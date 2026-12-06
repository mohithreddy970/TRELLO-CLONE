import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in backend/.env');
  process.exit(1);
}
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
const handle = (res, error) => error ? res.status(500).json({ error: error.message }) : null;

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/api/boards', async (_req, res) => {
  const { data, error } = await supabase.from('boards').select('id,title,lists(id,title,position,cards(id,title,description,position))').order('id');
  if (handle(res, error)) return;
  res.json(data);
});
app.post('/api/boards', async (req, res) => {
  const title = String(req.body.title || 'New Board').trim();
  const { data, error } = await supabase.from('boards').insert({ title }).select().single();
  if (handle(res, error)) return;
  res.status(201).json(data);
});
app.post('/api/lists', async (req, res) => {
  const { board_id, title } = req.body;
  if (!board_id || !String(title || '').trim()) return res.status(400).json({ error: 'board_id and title are required' });
  const { data, error } = await supabase.from('lists').insert({ board_id, title: String(title).trim() }).select().single();
  if (handle(res, error)) return;
  res.status(201).json(data);
});
app.delete('/api/lists/:id', async (req, res) => {
  const { error } = await supabase.from('lists').delete().eq('id', req.params.id);
  if (handle(res, error)) return;
  res.status(204).end();
});
app.post('/api/cards', async (req, res) => {
  const { list_id, title, description = '' } = req.body;
  if (!list_id || !String(title || '').trim()) return res.status(400).json({ error: 'list_id and title are required' });
  const { data, error } = await supabase.from('cards').insert({ list_id, title: String(title).trim(), description }).select().single();
  if (handle(res, error)) return;
  res.status(201).json(data);
});
app.delete('/api/cards/:id', async (req, res) => {
  const { error } = await supabase.from('cards').delete().eq('id', req.params.id);
  if (handle(res, error)) return;
  res.status(204).end();
});
app.patch('/api/cards/:id', async (req, res) => {
  const updates = {};
  if (typeof req.body.title === 'string') updates.title = req.body.title.trim();
  if (typeof req.body.description === 'string') updates.description = req.body.description;
  const { data, error } = await supabase.from('cards').update(updates).eq('id', req.params.id).select().single();
  if (handle(res, error)) return;
  res.json(data);
});
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
