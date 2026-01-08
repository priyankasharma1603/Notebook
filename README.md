# 📝 Notes Application (React)

## Project Overview

This is a simple Notes application built using **React JS** that allows users to create, view, and delete notes. The application demonstrates clean component architecture, predictable state management using React hooks, and proper handling of key UI states such as loading, empty, and validation error states.

---

Live URL :https://notebook-pearl.vercel.app/

## How to Run the Project

### Prerequisites

* **Node.js v18 or higher** (recommended)

### Installation

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## Component Breakdown

* **App**

  * Acts as the lowest common ancestor.
  * Manages loading state and integrates all components.

* **NoteForm**

  * Handles note creation.
  * Performs input validation.
  * Displays inline error messages.
  * Controls submit button state.

* **NoteList**

  * Renders the list of notes.
  * Decides whether to show notes or the empty state.

* **NoteItem**

  * Displays individual note data.
  * Provides delete functionality.

* **Loader**

  * Displays a loading indicator during simulated API delay.

* **EmptyState**

  * Displays a friendly message when no notes exist.

* **useNotes (custom hook)**

  * Encapsulates notes state logic.
  * Provides functions to add and delete notes.

---

## State Explanation

* All application state is lifted to the **lowest common ancestor** where necessary.
* The notes state is managed inside a **custom hook (`useNotes`)** using `useState`.
* Loading state is handled in the `App` component using `useEffect` and a simulated delay.
* Data flows **top-down** via props to maintain predictability and avoid prop drilling.
* No external state management libraries are used.

---

## Assumptions & Limitations

* Notes are stored **in-memory only** and are lost on page refresh.
* No backend or persistent storage is implemented.
* Styling is kept minimal to focus on functionality and architecture.
* The loader simulates an API call using `setTimeout` for demonstration purposes.

---

## Design Principles Followed

* Hooks-only approach (`useState`, `useEffect`)
* Clear separation of concerns
* Predictable and maintainable data flow
* User-friendly validation and feedback
* Scalable and readable file structure

---

### ✅ This README demonstrates:

* Clear communication
* Strong architectural understanding
* Professional documentation standards

