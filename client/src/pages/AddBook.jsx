import React from 'react';
import { Container, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import BookForm from '../components/BookForm';
import { addBook } from '../services/api';

const AddBook = () => {
  const navigate = useNavigate();

  const handleSubmit = async (bookData) => {
    try {
      await addBook(bookData);
      navigate('/');
    } catch (error) {
      alert('Failed to add book. Please try again.');
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <BookForm title="Add New Book" onSubmit={handleSubmit} />
      </Paper>
    </Container>
  );
};

export default AddBook;
