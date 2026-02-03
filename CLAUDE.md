# CLAUDE.md - AI Assistant Guide for Chore App

## Project Overview

This is an **Office Chore Management Application** - a full-stack web app for scheduling and tracking team chores with a calendar interface. It supports recurring tasks, team member assignment, and category-based organization.

## Tech Stack

### Frontend (client/)
- **React 18** with TypeScript
- **Vite** for build tooling and dev server
- **Tailwind CSS** for styling
- **react-big-calendar** with date-fns for calendar functionality
- **uuid** for generating unique identifiers

### Backend (server/)
- **Express.js** with TypeScript
- **Node.js** runtime
- **JSON file-based storage** (no database)
- **tsx** for development with hot reload

## Project Structure

```
├── client/                      # React frontend application
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Calendar/        # Calendar view component
│   │   │   ├── CategoryManager/ # Category CRUD UI
│   │   │   ├── ChoreForm/       # Add/edit chore modal
│   │   │   ├── Sidebar/         # Navigation and filters
│   │   │   └── TeamManager/     # Team member CRUD UI
│   │   ├── hooks/
│   │   │   └── useAppState.tsx  # Global state management (Context + Reducer)
│   │   ├── services/
│   │   │   └── api.ts           # API client functions
│   │   ├── types/
│   │   │   └── index.ts         # TypeScript type definitions
│   │   ├── App.tsx              # Main application component
│   │   ├── main.tsx             # Application entry point
│   │   └── index.css            # Global styles and Tailwind imports
│   ├── vite.config.ts           # Vite configuration with API proxy
│   ├── tailwind.config.js       # Tailwind CSS configuration
│   └── tsconfig.json            # TypeScript configuration
│
├── server/                      # Express backend application
│   ├── src/
│   │   ├── routes/
│   │   │   ├── chores.ts        # Chore CRUD endpoints
│   │   │   ├── team.ts          # Team member endpoints
│   │   │   └── categories.ts    # Category endpoints
│   │   ├── services/
│   │   │   └── storage.ts       # JSON file storage + recurrence logic
│   │   └── index.ts             # Express app entry point
│   ├── data/
│   │   └── chores.json          # Persistent data storage
│   └── tsconfig.json            # TypeScript configuration
│
└── README.md                    # User-facing documentation
```

## Development Workflow

### Running the Application

Start both services in separate terminals:

```bash
# Terminal 1: Start backend (port 3001)
cd server && npm run dev

# Terminal 2: Start frontend (port 5000)
cd client && npm run dev
```

The frontend proxies `/api/*` requests to the backend via Vite's proxy configuration.

### Building for Production

```bash
# Build client
cd client && npm run build

# Build server
cd server && npm run build
```

### Installing Dependencies

```bash
# Install client dependencies
cd client && npm install

# Install server dependencies
cd server && npm install
```

## Code Conventions

### TypeScript

- All code is written in TypeScript with strict typing
- Interfaces defined in `client/src/types/index.ts` (frontend) and `server/src/services/storage.ts` (backend)
- Use explicit return types for functions
- Prefer interfaces over type aliases for object shapes

### React Patterns

- **Functional components** only - no class components
- **useReducer + Context** for global state management (see `useAppState.tsx`)
- **Custom hooks** for encapsulating logic (e.g., `useAppState`)
- Component files use `.tsx` extension
- One component per file, matching filename to component name

### State Management

The app uses a reducer pattern with these action types:
- `SET_CHORES`, `ADD_CHORE`, `UPDATE_CHORE`, `DELETE_CHORE`
- `SET_TEAM_MEMBERS`, `ADD_TEAM_MEMBER`, `DELETE_TEAM_MEMBER`
- `SET_CATEGORIES`, `ADD_CATEGORY`, `DELETE_CATEGORY`
- `SET_VIEW`, `SET_MEMBER_FILTER`, `SET_CATEGORY_FILTER`
- `SET_LOADING`, `SET_ERROR`

### API Client Pattern

API functions are organized by resource in `client/src/services/api.ts`:
- `choreApi` - Chore operations
- `teamApi` - Team member operations
- `categoryApi` - Category operations

Each API module exports async functions that return typed data.

### Express Routes

- Routes use Express Router pattern
- All routes are prefixed with `/api/`
- Async handlers with try/catch for error handling
- JSON responses with appropriate HTTP status codes

### Styling

- **Tailwind CSS** for all styling
- Utility-first approach
- Custom colors defined inline
- Responsive design patterns used

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/chores` | Get all chores (raw) |
| GET | `/api/chores/expanded?start=&end=` | Get chores expanded for date range |
| POST | `/api/chores` | Create a new chore |
| PUT | `/api/chores/:id` | Update a chore |
| DELETE | `/api/chores/:id` | Delete a chore |
| GET | `/api/team-members` | Get all team members |
| POST | `/api/team-members` | Create team member |
| DELETE | `/api/team-members/:id` | Delete team member |
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create category |
| DELETE | `/api/categories/:id` | Delete category |

## Data Models

### Chore
```typescript
interface Chore {
  id: string;
  title: string;
  description?: string;
  categoryId: string;
  assigneeId: string | null;
  date: string; // ISO date string (YYYY-MM-DD)
  recurrence: {
    type: 'none' | 'daily' | 'weekly' | 'monthly';
    interval?: number;
    endDate?: string;
  };
  createdAt: string;
}
```

### TeamMember
```typescript
interface TeamMember {
  id: string;
  name: string;
  color: string; // Hex color for UI display
}
```

### Category
```typescript
interface Category {
  id: string;
  name: string;
  color: string; // Hex color for calendar events
}
```

## Key Implementation Details

### Recurring Chores

- Recurring chores are stored once in the database
- The `/api/chores/expanded` endpoint expands them into individual instances for a date range
- Expanded chore IDs follow the pattern: `{originalId}_{date}`
- Updates/deletes use the base ID (before underscore) to modify the original chore

### Data Persistence

- All data stored in `server/data/chores.json`
- File is read/written on each request (no caching)
- Default empty data returned if file doesn't exist

### Vite Proxy Configuration

Frontend requests to `/api/*` are proxied to `http://localhost:3001` during development (configured in `vite.config.ts`).

## Common Tasks for AI Assistants

### Adding a New Feature
1. Define types in `client/src/types/index.ts`
2. Add API endpoints in `server/src/routes/`
3. Update storage service if needed in `server/src/services/storage.ts`
4. Create/update API client in `client/src/services/api.ts`
5. Add state actions in `client/src/hooks/useAppState.tsx`
6. Build UI components in `client/src/components/`

### Modifying Data Structure
1. Update interfaces in both `client/src/types/index.ts` and `server/src/services/storage.ts`
2. Update `server/data/chores.json` if existing data needs migration
3. Update API routes and storage functions
4. Update frontend state and components

### Adding New API Endpoint
1. Create or modify route file in `server/src/routes/`
2. Register route in `server/src/index.ts` if new file
3. Add client API function in `client/src/services/api.ts`

## File Naming Conventions

- React components: PascalCase (e.g., `ChoreForm.tsx`)
- Component folders: PascalCase (e.g., `Calendar/`)
- Utility files: camelCase (e.g., `api.ts`, `storage.ts`)
- Route files: camelCase (e.g., `chores.ts`)

## Important Notes

- No test framework is currently configured
- No linting/formatting tools are configured
- ESM modules used (`"type": "module"` in package.json files)
- Server imports require `.js` extension for local files (TypeScript ESM requirement)
- Default team members: Alice, Bob, Charlie
- Default categories: Cleaning, Restocking, Maintenance, Kitchen, General
