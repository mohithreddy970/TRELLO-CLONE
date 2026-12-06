# Trello Clone – Task Management Application

A modern Trello-inspired task management application built using React, Node.js, Express.js, and Supabase.

## 1. Project Title

**Trello Clone – A Web-Based Task Management Application**

## 2. Project Description

The Trello Clone is a web-based task management application designed to help users organize tasks, manage activities, and track work efficiently using boards, lists, and cards.

The application provides a simple and user-friendly interface where users can create lists, add task cards, and delete unnecessary lists or cards.

The frontend is developed using React, while the backend uses Node.js and Express.js. Supabase is integrated as the database service to store and manage application data.

## 3. Problem Statement

Managing multiple tasks and activities manually can become difficult, especially when working on academic projects, assignments, or team activities.

Traditional task management methods such as notebooks and spreadsheets may not provide an organized and interactive way to manage tasks.

Therefore, this project aims to develop a digital task management application that provides a centralized platform for organizing tasks using boards, lists, and cards.

## 4. Objectives

- Develop a simple and responsive task management application.
- Provide an interactive interface for managing tasks.
- Allow users to create and delete lists.
- Allow users to create and delete task cards.
- Integrate React frontend with an Express backend.
- Store application data using Supabase.
- Understand full-stack web development concepts.
- Implement REST API communication between frontend and backend.

## 5. Project Features

### Board Management
- Display a Trello-style task board.
- Organize tasks into different lists.

### List Management
- Create new lists.
- Display lists on the board.
- Delete existing lists.

### Card Management
- Add task cards to lists.
- Display task cards.
- Delete unwanted cards.

### Application Features
- Modern and user-friendly interface.
- React-based frontend.
- REST API integration.
- Supabase database connectivity.
- Backend error handling.

**Note:** Features such as authentication, drag-and-drop, and multi-user collaboration are not included in the current starter version.

## 6. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and layout |
| JavaScript | Application functionality |
| React.js | Frontend development |
| Vite | Frontend development server and build tool |
| Node.js | Backend runtime |
| Express.js | REST API development |
| Supabase | Database and backend service |
| PostgreSQL | Relational database |
| Git | Version control |
| GitHub | Source code hosting |
| VS Code | Development environment |

## 7. Frontend Architecture and Technologies

The frontend is developed using React.js and Vite.

React provides a component-based architecture that helps organize the user interface into reusable components.

### Frontend Responsibilities

- Display the task management board.
- Render lists and cards.
- Provide forms and controls for creating tasks.
- Handle delete operations.
- Send HTTP requests to the backend API.
- Display data received from the backend.

### Frontend Technologies

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Fetch API

**Frontend URL:** http://localhost:5173

## 8. Backend Architecture and Technologies

The backend is developed using Node.js and Express.js.

The backend acts as an intermediary between the React frontend and Supabase database.

### Backend Responsibilities

- Receive frontend API requests.
- Process board, list, and card operations.
- Connect to Supabase.
- Retrieve and update database records.
- Return responses in JSON format.
- Handle API errors.

### Backend Technologies

- Node.js
- Express.js
- CORS
- dotenv
- Supabase JavaScript Client

**Backend URL:** http://localhost:5000

## 9. Supabase Database Integration

Supabase is used as the database platform for storing application information.

Supabase provides a PostgreSQL database and a JavaScript client that allows the Express backend to communicate with the database.

### Integration Process

1. Create a Supabase project.
2. Open the SQL Editor.
3. Execute the database schema.
4. Copy the Supabase Project URL.
5. Configure the service-role key in the backend environment file.
6. Initialize the Supabase client in the Express server.
7. Perform database operations through API endpoints.

**Security:** The Supabase service-role key is stored only in the backend `.env` file. It must never be exposed in frontend code or committed to GitHub.

## 10. Database Schema / Tables

The database uses PostgreSQL through Supabase.

The main database structure consists of three tables.

### Table 1: Boards

| Column | Description |
|---|---|
| id | Unique board identifier |
| title | Board name |
| created_at | Creation timestamp |

### Table 2: Lists

| Column | Description |
|---|---|
| id | Unique list identifier |
| board_id | Associated board ID |
| title | List name |
| position | List order |

### Table 3: Cards

| Column | Description |
|---|---|
| id | Unique card identifier |
| list_id | Associated list ID |
| title | Task title |
| description | Task description |
| position | Card order |

### Database Relationships

- One board can contain multiple lists.
- One list can contain multiple cards.
- Each list belongs to a board.
- Each card belongs to a list.

**Relationship Structure:**

Boards → Lists → Cards

The actual column types, constraints, and default values are defined in `supabase/schema.sql`.

## 11. Authentication and Authorization

The current version of the application does not implement user authentication.

The application uses a backend-controlled Supabase connection.

### Current Implementation

- No user registration.
- No login or logout functionality.
- No user-specific permissions.
- Backend uses the Supabase service-role key.

### Future Implementation

- Supabase Authentication.
- Email and password login.
- User registration.
- Role-based access control.
- Row Level Security (RLS).
- User-specific boards and tasks.

Authentication and proper database security should be implemented before public deployment.

## 12. API Endpoints and Documentation

The Express backend exposes REST API endpoints for communication with the frontend.

**Base URL:** `http://localhost:5000`

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend server status |

### Board Operations

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/boards` | Retrieve boards with their lists and cards |

### List and Card Operations

The exact list and card routes depend on the Express server implementation. Document the implemented routes here after checking `backend/server.js`.

### API Response Format

The API uses JSON for sending and receiving data.

Example health response:

```json
{
  "status": "ok"
}
```

## 13. AI Integration Details

The current version of the Trello Clone does not include AI integration.

### Possible Future AI Features

- AI-powered task suggestions.
- Automatic task description generation.
- Smart task prioritization.
- AI-generated project summaries.
- Natural-language task creation.

These features can be implemented using an AI API in a future version.

## 14. Project Folder Structure

The project is organized into separate frontend, backend, and database directories.

```text
trello-clone-modern-ui/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── trello-clone/
│   └── backend/
│       ├── server.js
│       ├── package.json
│       ├── package-lock.json
│       ├── .env
│       └── .env.example
│
├── supabase/
│   └── schema.sql
│
├── .gitignore
└── README.md
```

Adjust this structure if your actual project folders differ.

## 15. Installation and Setup Instructions

### Prerequisites

Install the following software:

- Node.js 18 or later
- npm
- Visual Studio Code
- Git
- Supabase account

### Step 1: Clone the Repository

```bash
git clone https://github.com/mohithreddy970/TRELLO-CLONE.git
```

```bash
cd TRELLO-CLONE
```

### Step 2: Configure Supabase Database

1. Open your Supabase project.
2. Navigate to SQL Editor.
3. Create a new query.
4. Copy the contents of `supabase/schema.sql`.
5. Execute the SQL query.

### Step 3: Configure Backend

Open the backend folder:

```bash
cd trello-clone/backend
```

Install dependencies:

```bash
npm install
```

Create your environment file by copying the example:

```powershell
Copy-Item .env.example .env
```

Configure the required environment variables.

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### Step 4: Configure Frontend

Open a second terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

### Step 5: Access the Application

Open your browser and visit:

`http://localhost:5173`

## 16. Environment Variables Configuration

Create a `.env` file inside the backend directory.

Example:

```env
PORT=5000

SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co

SUPABASE_SERVICE_ROLE_KEY=YOUR_SECRET_KEY
```

### Environment Variable Description

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| SUPABASE_URL | Supabase project URL |
| SUPABASE_SERVICE_ROLE_KEY | Private key for backend database access |

**Important Security Guidelines**

- Never upload `.env` to GitHub.
- Add `.env` to `.gitignore`.
- Never expose the service-role key in React.
- Use `.env.example` with placeholder values for documentation.
- Rotate any secret key that has been exposed in Git history.

## 17. Application Screenshots

Add screenshots of your running application in this section.

### Screenshot 1: Main Dashboard

![Main Dashboard](screenshots/dashboard.png)

### Screenshot 2: Board and Lists

![Board and Lists](screenshots/board-lists.png)

### Screenshot 3: Task Cards

![Task Cards](screenshots/task-cards.png)

### Screenshot 4: Backend API

![Backend API](screenshots/backend-api.png)

**Note:** Replace these example image paths with actual screenshots saved in your project.

## 18. Deployment Details

The current version is configured to run locally.

### Local Deployment

- Frontend: Vite development server.
- Backend: Node.js and Express server.
- Database: Supabase PostgreSQL.

### Possible Production Deployment

| Component | Suggested Platform |
|---|---|
| Frontend | Vercel / Netlify |
| Backend | Render / Railway |
| Database | Supabase |
| Source Code | GitHub |

### Deployment Requirements

- Configure production environment variables.
- Set the correct frontend API URL.
- Configure backend CORS for the deployed frontend.
- Keep Supabase secret keys on the server.
- Enable appropriate Supabase Row Level Security policies.

**Deployment Status:** Not deployed yet; local development setup.

## 19. Future Enhancements

The following features can improve the application:

1. User registration and login.
2. Drag-and-drop functionality for cards.
3. Edit and update task details.
4. Multiple boards.
5. Task deadlines and reminders.
6. Task priority management.
7. Search and filter functionality.
8. Multi-user collaboration.
9. Real-time updates using Supabase.
10. AI-powered task recommendations.
11. Responsive mobile interface.
12. Activity history and notifications.

## 20. References and Documentation

The following official documentation resources were used or are relevant to this project:

- React: https://react.dev/
- Node.js: https://nodejs.org/docs/
- Express.js: https://expressjs.com/
- Supabase: https://supabase.com/docs
- PostgreSQL: https://www.postgresql.org/docs/
- Vite: https://vite.dev/guide/
- JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- Git: https://git-scm.com/doc
- GitHub: https://docs.github.com/

---

## Project Information

| Field | Details |
|---|---|
| Project Name | Trello Clone |
| Project Type | Full-Stack Web Application |
| Frontend | React.js |
| Backend | Node.js + Express.js |
| Database | Supabase PostgreSQL |
| API Architecture | REST API |
| Version Control | Git and GitHub |
| Development Tool | Visual Studio Code |
| Project Status | Development Version |

**Developed as a full-stack web development project using React, Express.js, and Supabase.**
