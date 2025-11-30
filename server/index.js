import express from "express";
import pg from "pg";
import cors from "cors";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const port = 3002; // Changed port to avoid conflict with existing app

// PostgreSQL database configuration
const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT) || 5432,
});

// Connect to the database
db.connect();

// Middleware configuration
app.use(cors()); // Enable CORS for React frontend
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));

/**
 * Helper function to fetch book cover URL from Open Library API
 * @param {string} isbn - The ISBN of the book
 * @returns {string} - URL of the book cover image
 */
function getCoverUrl(isbn) {
  if (!isbn) return null;
  // Open Library Covers API - returns cover image by ISBN
  return `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;
}

/**
 * GET /api/books - Get all books
 */
app.get("/api/books", async (req, res) => {
  try {
    const sort = req.query.sort || "recency";
    let query = "SELECT * FROM books";

    switch (sort) {
      case "rating":
        query += " ORDER BY rating DESC, date_read DESC";
        break;
      case "title":
        query += " ORDER BY title ASC";
        break;
      case "recency":
      default:
        query += " ORDER BY date_read DESC";
        break;
    }

    const result = await db.query(query);
    
    const books = result.rows.map(book => ({
      ...book,
      cover_url: getCoverUrl(book.isbn)
    }));

    res.json(books);
  } catch (err) {
    console.error("Error fetching books:", err);
    res.status(500).json({ error: "Error loading books from database" });
  }
});

/**
 * GET /api/books/:id - Get a single book
 */
app.get("/api/books/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const result = await db.query("SELECT * FROM books WHERE id = $1", [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Book not found" });
    }

    const book = result.rows[0];
    book.cover_url = getCoverUrl(book.isbn);

    res.json(book);
  } catch (err) {
    console.error("Error fetching book:", err);
    res.status(500).json({ error: "Error loading book from database" });
  }
});

/**
 * POST /api/books - Add a new book
 */
app.post("/api/books", async (req, res) => {
  const { title, author, isbn, rating, notes, date_read } = req.body;

  try {
    if (!title || !author) {
      return res.status(400).json({ error: "Title and author are required" });
    }

    const result = await db.query(
      "INSERT INTO books (title, author, isbn, rating, notes, date_read) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [title, author, isbn || null, rating || null, notes || null, date_read || new Date()]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error adding book:", err);
    res.status(500).json({ error: "Error adding book to database" });
  }
});

/**
 * PUT /api/books/:id - Update an existing book
 */
app.put("/api/books/:id", async (req, res) => {
  const id = req.params.id;
  const { title, author, isbn, rating, notes, date_read } = req.body;

  try {
    if (!title || !author) {
      return res.status(400).json({ error: "Title and author are required" });
    }

    const result = await db.query(
      "UPDATE books SET title = $1, author = $2, isbn = $3, rating = $4, notes = $5, date_read = $6 WHERE id = $7 RETURNING *",
      [title, author, isbn || null, rating || null, notes || null, date_read || new Date(), id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating book:", err);
    res.status(500).json({ error: "Error updating book in database" });
  }
});

/**
 * DELETE /api/books/:id - Delete a book
 */
app.delete("/api/books/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const result = await db.query("DELETE FROM books WHERE id = $1 RETURNING id", [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json({ message: "Book deleted successfully", id: id });
  } catch (err) {
    console.error("Error deleting book:", err);
    res.status(500).json({ error: "Error deleting book from database" });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
