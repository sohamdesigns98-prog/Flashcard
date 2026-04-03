# Flashcard Learning App

Student: Soham Mundhe  
Student ID: 25966209  
Unit: Internet Programming

A single-page flashcard learning app built for an Internet Programming assignment. The project allows users to create, view, update, delete, search, and filter flashcards through a React frontend and a Node.js/Express/MongoDB backend.

## Project Overview

This project was designed as a realistic student CRUD application with a strong focus on:

- single-page application behavior
- full database-backed CRUD operations
- clean user flow for managing flashcards
- polished presentation and usability
- simple, maintainable project structure

The app lets users:

- browse flashcards in a card grid
- reveal answers
- add new flashcards
- edit existing flashcards
- delete flashcards
- search flashcards by question text
- filter flashcards by topic and difficulty

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide React

### Backend

- Node.js
- Express
- MongoDB Atlas
- Mongoose

## Project Structure

```text
Flashcard_app/
  client/   React frontend
  server/   Express + MongoDB backend
```

### Frontend Highlights

- `client/src/App.jsx`
  Main page container and state orchestration
- `client/src/components/flashcard/`
  Flashcard card, filters, dialogs, and feedback components
- `client/src/services/flashcardService.js`
  Frontend API layer for backend communication

### Backend Highlights

- `server/server.js`
  Express app entry point
- `server/config/db.js`
  MongoDB connection setup
- `server/models/Flashcard.js`
  Flashcard schema/model
- `server/controllers/flashcardController.js`
  CRUD controller logic
- `server/routes/flashcardRoutes.js`
  Flashcard API routes

## Features

- Single-page app behavior
- MongoDB-backed flashcard storage
- Create flashcards
- Read all flashcards
- Update flashcards
- Delete flashcards
- Search and filter tools
- Reveal/hide answer interaction
- Friendly loading, success, and error states
- Seed script for sample flashcards

## CRUD Mapping

| Operation | Frontend | Backend |
|---|---|---|
| Create | Add Flashcard dialog | `POST /api/flashcards` |
| Read | Flashcard grid load on page open | `GET /api/flashcards` |
| Update | Edit Flashcard dialog | `PUT /api/flashcards/:id` |
| Delete | Delete confirmation dialog | `DELETE /api/flashcards/:id` |

Optional review route also exists:

- `PATCH /api/flashcards/:id/review`

## Setup Instructions

### 1. Clone and open the project

```bash
git clone <your-repo-url>
cd Flashcard_app
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd ../server
npm install
```

### 4. Configure backend environment variables

Create `server/.env` and add:

```env
PORT=5001
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
```

### 5. Optional frontend environment variable

Create `client/.env` if you want to set the API base URL explicitly:

```env
VITE_API_BASE_URL=http://localhost:5001/api
```

If omitted, the frontend already defaults to `http://localhost:5001/api`.

## Running the App

### Start the backend

```bash
cd server
npm run dev
```

### Start the frontend

```bash
cd client
npm run dev
```

Then open:

```text
http://localhost:5173
```

## Seed Sample Flashcards

To clear the current flashcards collection and insert sample data:

```bash
cd server
npm run seed
```

## API Endpoints

### Health and base routes

- `GET /`
- `GET /api/health`

### Flashcard routes

- `GET /api/flashcards`
- `POST /api/flashcards`
- `PUT /api/flashcards/:id`
- `DELETE /api/flashcards/:id`
- `PATCH /api/flashcards/:id/review`

## Validation and Error Handling

The backend includes:

- required validation for question, answer, category
- difficulty validation (`Easy`, `Medium`, `Hard`)
- invalid MongoDB ID handling
- JSON parse error handling
- useful API error messages for frontend feedback

## Current User Flow

1. The frontend loads all flashcards from MongoDB through the backend API.
2. Users can browse cards in the grid.
3. Users can search or filter cards using the right-side control panel.
4. Users can add, edit, or delete cards through dialogs.
5. UI feedback appears for loading, success, and error states.

## Submission Notes

This project satisfies the core assignment requirements by providing:

- SPA-like behavior
- full CRUD operations with MongoDB
- a clear and realistic business flow
- a polished interface for a student assignment
- separated frontend/backend structure

## Future Improvements

If the project were extended further, possible next steps would include:

- mark cards as reviewed from the UI
- review history and progress tracking
- deck grouping
- authentication
- deployment