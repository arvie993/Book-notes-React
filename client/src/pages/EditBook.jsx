import React, { useEffect, useState } from 'react';
import { Container, Paper, CircularProgress, Box, Alert } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import BookForm from '../components/BookForm';
import { getBook, updateBook } from '../services/api';

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const data = await getBook(id);
        setBook(data);
      } catch (err) {
        setError('Failed to load book details.');
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleSubmit = async (bookData) => {
    try {
      await updateBook(id, bookData);
      navigate('/');
    } catch (error) {
      alert('Failed to update book. Please try again.');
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
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <BookForm title="Edit Book" initialData={book} onSubmit={handleSubmit} />
      </Paper>
    </Container>
  );
};

export default EditBook;
