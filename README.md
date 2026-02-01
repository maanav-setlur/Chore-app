# Office Chores App

A team chore management application with a calendar view for scheduling and tracking tasks.

## Features

- Calendar view with month, week, and day views
- Add, edit, and delete chores
- Filter chores by team member
- Filter chores by category (Cleaning, Restocking, Maintenance, Kitchen)
- Assign chores to team members (Alice, Bob, Charlie)
- Color-coded events for easy visualization

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- react-big-calendar

### Backend
- Express.js
- TypeScript
- Node.js

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.tsx         # Main application
│   │   └── index.css       # Global styles
│   ├── vite.config.ts      # Vite configuration
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── index.ts        # Server entry point
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

1. Install client dependencies:
```bash
cd client && npm install
```

2. Install server dependencies:
```bash
cd server && npm install
```

### Running the Application

Start both frontend and backend:

```bash
# Start the server (runs on port 3001)
cd server && npm run dev

# In another terminal, start the client (runs on port 5000)
cd client && npm run dev
```

The application will be available at `http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/chores` | Get all chores |
| POST | `/api/chores` | Create a new chore |
| PUT | `/api/chores/:id` | Update a chore |
| DELETE | `/api/chores/:id` | Delete a chore |
| GET | `/api/team-members` | Get all team members |
| GET | `/api/categories` | Get all categories |

## Usage

1. Click "+ Add New Chore" to create a new task
2. Use the calendar navigation to view different dates
3. Switch between Month, Week, and Day views
4. Filter chores by team member using the sidebar
5. Filter chores by category using the sidebar
6. Click on a chore event to view or edit details
