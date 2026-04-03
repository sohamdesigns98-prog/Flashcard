# Flashcard Learning App

Student: Soham Mundhe  
Student ID: 25966209  
Course: Internet Programming

A single-page flashcard learning app for quick, engaging knowledge recall.

---

## 1. Project Overview

Flashcard Learning App is a web-based flashcard application designed to help users quickly capture, organise, and review bite-sized knowledge. Instead of static notes or long-form content, the app focuses on short prompts that can be flipped to reveal answers, making learning more interactive and lightweight.

The core problem this project addresses is the friction in revisiting small pieces of information. Traditional note-taking tools are not optimised for quick recall. Flashcard Learning App simplifies this by turning knowledge into cards that are easy to browse, edit, and revisit in a seamless interface.

---

## 2. Technical Stack

The application is built using a full-stack JavaScript architecture:

**Frontend**

* React (Single Page Application)
* Vite (development and build tool)
* Component-based architecture for dynamic UI updates

**Styling**

* Tailwind CSS
* Custom UI system with consistent spacing, typography, and visual hierarchy

**Backend**

* Node.js with Express
* RESTful API for flashcard operations

**Database**

* MongoDB Atlas (cloud database)
* Mongoose for schema and data modelling

**Routing & Data Flow**

* Client-side routing handled within React (SPA behaviour)
* API communication via HTTP requests between frontend and backend

**Deployment (Local Setup)**

* Frontend runs on `localhost:5173`
* Backend runs on `localhost:5001`

---

## 3. Features

* Create, edit, and delete flashcards (full CRUD functionality)
* Reveal answers interactively within the same page
* Dynamic search and filtering by topic and difficulty
* Seamless single-page experience (no page reloads)
* Responsive layout with structured card grid
* Visual feedback for loading and error states
* Clean and minimal UI with clear hierarchy
* Seed script for generating sample flashcards
* Modular component-based frontend architecture

---

## 4. Folder Structure

The project is divided into two main parts: frontend (`client`) and backend (`server`).

```
FLASHCARD_APP/
│
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # UI components (cards, layout, dialogs)
│   │   ├── services/      # API communication layer
│   │   ├── App.jsx        # Main app structure
│   │   └── main.jsx       # Entry point
│   ├── public/
│   └── index.html        # Single HTML file (SPA requirement)
│
├── server/                # Express backend
│   ├── config/            # Database connection
│   ├── controllers/       # Business logic
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   ├── seeds/             # Sample data seeding script
│   └── server.js          # Backend entry point
│
└── README.md
```

This structure separates concerns clearly, making the codebase easier to maintain and extend.

---

## 5. Challenges & Learnings

Coming from a non-coding background, the biggest challenge was understanding how the frontend and backend actually communicate with each other. Initially, I could see the UI working, but I didn’t fully understand how data was being fetched, updated, or stored. It took time to grasp how API routes connect to controllers, and how those controllers interact with the database.

I also struggled with maintaining a consistent UI while adding functionality. Small changes in layout or component structure would sometimes break the design or cause unexpected behaviour. Through this, I learned the importance of structuring components properly and thinking in terms of reusable UI blocks rather than isolated elements.

This project helped me move from just designing interfaces to actually understanding how they are built and connected to real data, which was a major shift in how I approach digital products.


## 6. How to Run the Project

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd FLASHCARD_APP
```

### 2. Setup backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example`:

```env
PORT=5001
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
```

Run backend:

```bash
npm run dev
```

---

### 3. Setup frontend

```bash
cd ../client
npm install
npm run dev
```

---

### 4. (Optional) Seed sample data

```bash
cd ../server
node seeds/seedFlashcards.js
```

---

## 7. Summary

Flashcard Learning App demonstrates a complete full-stack single-page application with a focus on smooth interaction, clean UI, and practical CRUD functionality. It combines frontend responsiveness with backend data persistence to create a simple but effective learning tool.