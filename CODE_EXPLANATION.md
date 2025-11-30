# Code Explanation

This document explains the internal workings of the Book Notes application, detailing how the frontend and backend interact and how the code is structured.

## 1. Backend (`server/`)

The backend is a RESTful API built with **Node.js** and **Express**, using a **PostgreSQL** database for persistence.

### `server/index.js`
This is the main entry point for the server.

*   **Configuration**:
    *   Uses `dotenv` to load database credentials from `.env`.
    *   Connects to PostgreSQL using the `pg` library.
    *   Enables CORS to allow requests from the React frontend.
    *   Parses JSON request bodies using `express.json()`.

*   **Helper Functions**:
    *   `getCoverUrl(isbn)`: Generates a URL for the book cover using the Open Library Covers API. This is calculated dynamically when fetching books, rather than stored in the database.

*   **API Endpoints**:
    *   `GET /api/books`: Fetches all books. Supports a `?sort=` query parameter to sort by 'recency', 'rating', or 'title'. It appends the `cover_url` to each book object before sending the response.
    *   `GET /api/books/:id`: Fetches a single book by its ID.
    *   `POST /api/books`: Creates a new book. Expects `title`, `author`, `isbn`, `rating`, `notes`, and `date_read` in the request body.
    *   `PUT /api/books/:id`: Updates an existing book.
    *   `DELETE /api/books/:id`: Deletes a book from the database.

### `server/queries.sql`
Contains the SQL schema for the application. It defines the `books` table with columns for `id`, `title`, `author`, `isbn`, `rating`, `notes`, and `date_read`.

---

## 2. Frontend (`client/`)

The frontend is a Single Page Application (SPA) built with **React** and **Vite**, using **Material UI (MUI)** for styling.

### `client/src/main.jsx`
The entry point that mounts the React application into the DOM.

### `client/src/App.jsx`
Sets up the application shell:
*   **Theme**: Configures the Material UI theme (colors, typography).
*   **Routing**: Uses `react-router-dom` to define routes:
    *   `/`: Renders the `Home` page (list of books).
    *   `/add`: Renders the `AddBook` page.
    *   `/edit/:id`: Renders the `EditBook` page for a specific book.
*   **Layout**: Includes the `Header` component on all pages.

### `client/src/services/api.js`
A centralized service module for making HTTP requests to the backend using **Axios**.
*   Defines functions like `getBooks`, `getBook`, `addBook`, `updateBook`, and `deleteBook`.
*   Base URL is configured to point to the backend server (currently `http://localhost:3002/api/books`).

### Pages (`client/src/pages/`)
*   **`Home.jsx`**:
    *   Fetches the list of books on mount using `useEffect`.
    *   Manages state for `books`, `loading`, `error`, and `sort` order.
    *   Renders a grid of `BookCard` components.
    *   Handles sorting changes and book deletion.
*   **`AddBook.jsx`**:
    *   Renders the `BookForm` component to create a new entry.
*   **`EditBook.jsx`**:
    *   Fetches the existing book data based on the URL ID.
    *   Renders the `BookForm` pre-filled with data for editing.

### Components (`client/src/components/`)
*   **`BookCard.jsx`**: Displays an individual book's cover, title, author, rating, and notes. Includes "Edit" and "Delete" buttons.
*   **`BookForm.jsx`**: A reusable form component used for both adding and editing books. It handles form validation and submission.
*   **`Header.jsx`**: The top navigation bar containing the app title and links to "Home" and "Add Book".
