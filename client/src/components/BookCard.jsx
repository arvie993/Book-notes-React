import React from 'react';
import { Card, CardContent, CardMedia, Typography, CardActions, Button, Rating, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const BookCard = ({ book, onDelete }) => {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {book.cover_url && (
        <CardMedia
          component="img"
          height="300"
          image={book.cover_url}
          alt={book.title}
          sx={{ objectFit: 'contain', pt: 2 }}
        />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="div">
          {book.title}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          by {book.author}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Rating value={parseFloat(book.rating)} readOnly precision={0.5} />
          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            ({book.rating})
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          Read on: {new Date(book.date_read).toLocaleDateString()}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
          {book.notes}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" startIcon={<EditIcon />} component={RouterLink} to={`/edit/${book.id}`}>
          Edit
        </Button>
        <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => onDelete(book.id)}>
          Delete
        </Button>
      </CardActions>
    </Card>
  );
};

export default BookCard;
