# Notes App Frontend

A modern, responsive React.js frontend for the AI-Driven Project Notes App.

## Features

- ✅ User authentication (login page - frontend only)
- ✅ Create new notes
- ✅ View list of all notes
- ✅ Select and view note details
- ✅ Edit existing notes
- ✅ Delete notes
- ✅ Filter notes by date
- ✅ Modern, responsive UI design

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Login.jsx          # Login page component
│   │   ├── Login.css
│   │   ├── NotesList.jsx      # Notes list with filtering
│   │   ├── NotesList.css
│   │   ├── CreateNote.jsx     # Create new note component
│   │   ├── CreateNote.css
│   │   ├── NoteDetail.jsx     # View/Edit note component
│   │   └── NoteDetail.css
│   ├── App.jsx                # Main app component with routing
│   ├── App.css
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Technologies Used

- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern CSS features

## Demo Credentials

For now, any email and password combination will work for login (frontend only). This will be connected to a backend authentication system later.

## Notes Storage

Currently, notes are stored in browser localStorage. This will be replaced with a backend API and database in future iterations.
