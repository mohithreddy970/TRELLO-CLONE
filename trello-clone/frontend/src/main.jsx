
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const API = 'http://localhost:5000/api';

async function request(path, options = {}) {
  const r = await fetch(API + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });

  if (!r.ok) {
    const d = await r.json().catch(() => ({}));
    throw new Error(d.error || `Request failed (${r.status})`);
  }

  return r.status === 204 ? null : r.json();
}

function App() {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [listTitle, setListTitle] = useState('');
  const [cardInputs, setCardInputs] = useState({});
  const [activeNav, setActiveNav] = useState('Boards');

  const [filterText, setFilterText] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [sortMode, setSortMode] = useState('default');
  const [collapsed, setCollapsed] = useState(false);

  // Load boards from backend
  async function load() {
    try {
      const data = await request('/boards');
      setBoards(Array.isArray(data) ? data : []);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // Overall project count
  const totalProjects = boards.length;

  // Select board according to navigation
  const board = (() => {
    if (activeNav === 'Boards') {
      return boards[0] || null;
    }

    if (activeNav === 'Project board') {
      return boards.find(
        b => b.title?.toLowerCase() === 'project board'
      ) || null;
    }

    if (activeNav === 'Team tasks') {
      return boards.find(
        b => b.title?.toLowerCase() === 'team tasks'
      ) || null;
    }

    if (activeNav === 'Personal') {
      return boards.find(
        b => b.title?.toLowerCase() === 'personal'
      ) || null;
    }

    return null;
  })();

  // Add list
  async function addList(e) {
    e.preventDefault();

    if (!listTitle.trim() || !board) return;

    try {
      await request('/lists', {
        method: 'POST',
        body: JSON.stringify({
          board_id: board.id,
          title: listTitle.trim()
        })
      });

      setListTitle('');
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  // Add card
  async function addCard(e, listId) {
    e.preventDefault();

    const title = cardInputs[listId] || '';

    if (!title.trim()) return;

    try {
      await request('/cards', {
        method: 'POST',
        body: JSON.stringify({
          list_id: listId,
          title: title.trim()
        })
      });

      setCardInputs(v => ({
        ...v,
        [listId]: ''
      }));

      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  // Delete card
  async function deleteCard(id) {
    try {
      await request(`/cards/${id}`, {
        method: 'DELETE'
      });

      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  // Delete list
  async function deleteList(id) {
    if (!window.confirm('Delete this list and its cards?')) return;

    try {
      await request(`/lists/${id}`, {
        method: 'DELETE'
      });

      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  // Navigation
  function navigate(page) {
    setActiveNav(page);
    setError('');
    setFilterText('');
    setShowFilter(false);
    setSortMode('default');
    setCollapsed(false);
    setListTitle('');
  }

  if (loading) {
    return <main className="loading">Loading your workspace…</main>;
  }

  const boardPages = [
    'Boards',
    'Project board',
    'Team tasks',
    'Personal'
  ];

  const showBoard = boardPages.includes(activeNav);

  return (
    <div className="shell">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <span className="logo">▦</span>
          <span>
            Trello<span className="brandAccent">Lite</span>
          </span>
        </div>

        <div className="workspace">
          <div className="workspaceBadge">G</div>
          <div>
            <b>My Workspace</b>
            <small>Free workspace</small>
          </div>
          <span className="dots">···</span>
        </div>

        <nav>
          <div className="navlabel">WORKSPACE</div>

          <a
            href="#boards"
            className={activeNav === 'Boards' ? 'active' : ''}
            onClick={e => {
              e.preventDefault();
              navigate('Boards');
            }}
          >
            <span>▦</span> Boards
          </a>

          <a
            href="#activity"
            className={activeNav === 'Activity' ? 'active' : ''}
            onClick={e => {
              e.preventDefault();
              navigate('Activity');
            }}
          >
            <span>◷</span> Activity
          </a>

          <a
            href="#settings"
            className={activeNav === 'Settings' ? 'active' : ''}
            onClick={e => {
              e.preventDefault();
              navigate('Settings');
            }}
          >
            <span>⚙</span> Settings
          </a>

          <div className="navlabel projectsLabel">
            YOUR PROJECT
          </div>

          <a
            href="#project"
            className={activeNav === 'Project board' ? 'active project' : 'project'}
            onClick={e => {
              e.preventDefault();
              navigate('Project board');
            }}
          >
            <span className="dot purple" /> Project board
          </a>

          <a
            href="#team"
            className={activeNav === 'Team tasks' ? 'active' : ''}
            onClick={e => {
              e.preventDefault();
              navigate('Team tasks');
            }}
          >
            <span className="dot blue" /> Team tasks
          </a>

          <a
            href="#personal"
            className={activeNav === 'Personal' ? 'active' : ''}
            onClick={e => {
              e.preventDefault();
              navigate('Personal');
            }}
          >
            <span className="dot green" /> Personal
          </a>
        </nav>

        <div className="sidebarBottom">

          <div className="upgrade">
            <strong>Keep your work moving</strong>
            <p>Organize tasks and make progress every day.</p>
          </div>

          <div className="user">
            <div className="avatar">G</div>
            <div>
              <b>Guest User</b>
              <small>Workspace member</small>
            </div>
            <span>···</span>
          </div>

        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="main">

        {/* HEADER */}
        <header className="topbar">
          <div className="crumb">
            Workspace <span>/</span> {activeNav}
            <span>/</span> <b>{board?.title || activeNav}</b>
          </div>

          <div className="topActions">
            <button className="search" type="button">
              ⌕ <span>Search</span> <kbd>⌘ K</kbd>
            </button>
            <button className="iconButton" type="button">♧</button>
            <button className="iconButton" type="button">?</button>
            <div className="avatar smallAvatar">G</div>
          </div>
        </header>

        {/* CONTENT */}
        <section className="content">

          {error && (
            <div className="error">
              {error}
            </div>
          )}

          {/* BOARD PAGES */}
          {showBoard && (
            <>

              {/* BOARD INTRO */}
              <div className="boardIntro">
                <div>
                  <div className="boardIcon">▦</div>

                  <h1>
                    {activeNav === 'Team tasks'
                      ? 'Team Tasks'
                      : activeNav === 'Personal'
                      ? 'Personal Tasks'
                      : board?.title || 'My Trello Board'}
                  </h1>

                  <p>
                    {activeNav === 'Team tasks'
                      ? 'Organize and manage team work.'
                      : activeNav === 'Personal'
                      ? 'Organize your personal work.'
                      : "Plan, organize, and track your team's work."}
                  </p>
                </div>

                <div className="introButtons">
                  <button className="softButton" type="button">
                    ♧ Share
                  </button>
                  <button className="softButton" type="button">
                    ···
                  </button>
                </div>
              </div>

              {/* OVERALL PROJECT COUNT */}
              <div className="projectStats">
                <div className="statCard">
                  <h3>Overall Projects</h3>
                  <div className="statNumber">{totalProjects}</div>
                  <p>Total projects in your workspace</p>
                </div>
              </div>

              {/* TOOLBAR */}
              <div className="toolbar">

                <div className="filterButtons">

                  <button
                    type="button"
                    onClick={() => setShowFilter(v => !v)}
                  >
                    ☷ Filter
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSortMode(prev =>
                        prev === 'default'
                          ? 'az'
                          : prev === 'az'
                          ? 'za'
                          : 'default'
                      )
                    }
                  >
                    ↕ Sort
                    {sortMode === 'az'
                      ? ' (A-Z)'
                      : sortMode === 'za'
                      ? ' (Z-A)'
                      : ''}
                  </button>

                  <button
                    type="button"
                    onClick={() => setCollapsed(v => !v)}
                  >
                    ◉ Group
                    {collapsed ? ' (Expand)' : ' (Collapse)'}
                  </button>

                </div>

                <form className="addListForm" onSubmit={addList}>
                  <input
                    value={listTitle}
                    onChange={e => setListTitle(e.target.value)}
                    placeholder="Name a new list…"
                    disabled={!board}
                  />
                  <button className="primary" disabled={!board}>
                    + Add list
                  </button>
                </form>

              </div>

              {/* FILTER SEARCH */}
              {showFilter && (
                <div className="filterSearch">
                  <input
                    value={filterText}
                    onChange={e => setFilterText(e.target.value)}
                    placeholder="Search tasks..."
                  />

                  <button
                    type="button"
                    onClick={() => setFilterText('')}
                  >
                    Clear
                  </button>
                </div>
              )}

              {/* BOARD CONTENT */}
              {!board ? (

                <div className="empty">
                  <h2>{activeNav} board not found</h2>
                  <p>
                    Create a board named "{activeNav}" in your database
                    before adding lists or cards.
                  </p>
                </div>

              ) : (

                <section className="board">

                  {(board.lists || [])
                    .slice()
                    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
                    .map((list, i) => (

                      <article
                        className={`list list${i % 4}`}
                        key={list.id}
                      >

                        <div className="listHeader">
                          <span className="listDot" />
                          <h2>{list.title}</h2>

                          <span className="count">
                            {list.cards?.length || 0}
                          </span>

                          <button
                            className="deleteList"
                            type="button"
                            title="Delete list"
                            onClick={() => deleteList(list.id)}
                          >
                            ···
                          </button>
                        </div>

                        {!collapsed && (
                          <div className="cards">

                            {(list.cards || [])
                              .filter(card =>
                                (card.title || '')
                                  .toLowerCase()
                                  .includes(filterText.toLowerCase())
                              )
                              .slice()
                              .sort((a, b) => {
                                if (sortMode === 'az') {
                                  return (a.title || '').localeCompare(
                                    b.title || ''
                                  );
                                }

                                if (sortMode === 'za') {
                                  return (b.title || '').localeCompare(
                                    a.title || ''
                                  );
                                }

                                return (a.position ?? 0) -
                                  (b.position ?? 0);
                              })
                              .map((card, j) => (

                                <div className="task" key={card.id}>

                                  <div className={`taskStripe stripe${j % 4}`} />

                                  <p>{card.title}</p>

                                  {card.description && (
                                    <small>{card.description}</small>
                                  )}

                                  <div className="taskMeta">
                                    <span className={`tag tag${j % 4}`}>
                                      {[
                                        'Task',
                                        'In progress',
                                        'Priority',
                                        'Project'
                                      ][j % 4]}
                                    </span>

                                    <span className="taskAvatar">G</span>
                                  </div>

                                  <button
                                    className="deleteCard"
                                    type="button"
                                    title="Delete card"
                                    onClick={() => deleteCard(card.id)}
                                  >
                                    ×
                                  </button>

                                </div>

                              ))}

                          </div>
                        )}

                        {!collapsed && (
                          <form
                            className="cardForm"
                            onSubmit={e => addCard(e, list.id)}
                          >
                            <input
                              value={cardInputs[list.id] || ''}
                              onChange={e =>
                                setCardInputs(v => ({
                                  ...v,
                                  [list.id]: e.target.value
                                }))
                              }
                              placeholder="Add a task…"
                            />

                            <button type="submit" title="Add card">
                              ＋
                            </button>
                          </form>
                        )}

                      </article>

                    ))}

                  {/* ADD LIST */}
                  <form className="newList" onSubmit={addList}>
                    <span>＋</span>

                    <input
                      value={listTitle}
                      onChange={e => setListTitle(e.target.value)}
                      placeholder="Add another list"
                      disabled={!board}
                    />

                    <button type="submit" disabled={!board}>
                      Add
                    </button>
                  </form>

                </section>

              )}

            </>
          )}

          {/* ACTIVITY */}
          {activeNav === 'Activity' && (
            <div className="empty">
              <h1>Activity</h1>
              <p>Workspace activity will appear here.</p>
              <button
                className="primary"
                onClick={() => navigate('Boards')}
              >
                Return to Boards
              </button>
            </div>
          )}

          {/* SETTINGS */}
          {activeNav === 'Settings' && (
            <div className="empty">
              <h1>Workspace Settings</h1>
              <p>Manage your workspace settings here.</p>
              <button
                className="primary"
                onClick={() => navigate('Boards')}
              >
                Return to Boards
              </button>
            </div>
          )}

        </section>

        <footer>
          Made for focused work <span>•</span> TrelloLite
        </footer>

      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
