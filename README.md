# Book Notes (Essential Version)

This is a streamlined version of the Book Notes application, containing only the essential files required for the full-stack application to function. It consists of a React frontend and a Node.js/Express backend backed by a PostgreSQL database.

## Project Structure

- **client/**: The React frontend application (Vite).
- **server/**: The Node.js/Express backend API.

## Prerequisites

- **Node.js**: Ensure you have Node.js installed.
- **PostgreSQL**: You need a local PostgreSQL database running.

## Setup Instructions

### 1. Database Setup

1.  Create a PostgreSQL database (e.g., `book_notes`).
2.  Run the SQL commands in `server/queries.sql` to create the necessary table (`books`).

### 2. Server Setup

1.  Navigate to the server directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  **Environment Variables**: Ensure you have a `.env` file in the `server/` directory with your database credentials. It should look like this:
    ```env
    DB_USER=your_postgres_user
    DB_HOST=localhost
    DB_NAME=book_notes
    DB_PASSWORD=your_postgres_password
    DB_PORT=5432
    ```
4.  Start the server:
    ```bash
    node index.js
    ```
    *The server runs on **http://localhost:3002**.*

### 3. Client Setup

1.  Open a new terminal and navigate to the client directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    *The client runs on **http://localhost:5173**.*

## Usage

Open your browser to `http://localhost:5173` to view and interact with the application. You can add books, view your list, and sort them by rating or recency.

## Notes

- The backend server port has been configured to **3002** to avoid conflicts with other running instances.
- The frontend API calls are pointed to `http://localhost:3002/api/books`.
