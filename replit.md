# Office Chores App

A team chore management application with a calendar view for scheduling and tracking tasks.

## Overview

This is a full-stack application for managing office chores among team members. It features a calendar interface to schedule and view chores by team member and category.

## Project Architecture

- **Frontend**: React 18 with Vite, TypeScript, Tailwind CSS
- **Backend**: Express.js with TypeScript
- **UI Components**: react-big-calendar for calendar views

## Project Structure

```
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.tsx      # Main application
│   │   └── index.css    # Global styles
│   ├── vite.config.ts   # Vite configuration
│   └── package.json
├── server/              # Express backend
│   ├── src/
│   │   ├── routes/      # API routes
│   │   ├── services/    # Business logic
│   │   └── index.ts     # Server entry point
│   └── package.json
└── replit.md            # This file
```

## Running the Application

The application runs both frontend and backend:
- Frontend: Vite dev server on port 5000
- Backend: Express server on port 3001

API calls from the frontend are proxied to the backend via Vite's proxy configuration.

## API Endpoints

- `GET /api/health` - Health check
- `/api/chores` - Chore management
- `/api/team-members` - Team member management
- `/api/categories` - Category management
