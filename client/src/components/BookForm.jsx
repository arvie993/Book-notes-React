import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Rating, Typography, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const BookForm = ({ initialData, onSubmit, title }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    rating: 0,
    notes: '',
    date_read: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        date_read: initialData.date_read ? new Date(initialData.date_read).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRatingChange = (event, newValue) => {
    setFormData((prev) => ({
      ...prev,
      rating: newValue,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
      <Typography variant="h5" gutterBottom>
        {title}
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            required
            fullWidth
            label="Book Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="Author"
            name="author"
            value={formData.author}
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="ISBN"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            helperText="Used to fetch book cover"
          />
        </Grid>
        <Grid item xs={12}>
          <Typography component="legend">Rating</Typography>
          <Rating
            name="rating"
            value={Number(formData.rating)}
            onChange={handleRatingChange}
            precision={0.5}
            size="large"
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Date Read"
            type="date"
            name="date_read"
            value={formData.date_read}
            onChange={handleChange}
            InputLabelProps={{
              shrink: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Notes"
            name="notes"
            multiline
            rows={4}
            value={formData.notes}
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12}>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={() => navigate('/')}>
              Cancel
            </Button>
            <Button type="submit" variant="contained">
              Save Book
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default BookForm;
