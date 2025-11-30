import React, { useEffect, useState } from 'react';
import { Container, Grid, Typography, FormControl, InputLabel, Select, MenuItem, Box, CircularProgress, Alert } from '@mui/material';
import BookCard from '../components/BookCard';
import { getBooks, deleteBook } from '../services/api';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [sort, setSort] = useState('recency');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const data = await getBooks(sort);
      setBooks(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch books. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [sort]);

  const handleSortChange = (event) => {
    setSort(event.target.value);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await deleteBook(id);
        setBooks(books.filter((book) => book.id !== id));
      } catch (err) {
        alert('Failed to delete book.');
      }
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          My Books
        </Typography>
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel id="sort-label">Sort By</InputLabel>
          <Select
            labelId="sort-label"
            value={sort}
            label="Sort By"
            onChange={handleSortChange}
          >
            <MenuItem value="recency">Recency</MenuItem>
            <MenuItem value="rating">Rating</MenuItem>
            <MenuItem value="title">Title</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {books.length === 0 ? (
        <Typography variant="h6" align="center" color="text.secondary">
          No books found. Start by adding one!
        </Typography>
      ) : (
        <Grid container spacing={4}>
          {books.map((book) => (
            <Grid item key={book.id} xs={12} sm={6} md={4}>
              <BookCard book={book} onDelete={handleDelete} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Home;
