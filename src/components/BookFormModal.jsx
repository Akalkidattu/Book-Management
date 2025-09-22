import React, { useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem } from '@mui/material';
import { useForm } from 'react-hook-form';

const genres = ['Fiction', 'Nonfiction', 'Science', 'Fantasy'];
const statuses = ['Available', 'Issued'];

const BookFormModal = ({ open, onClose, book, onSubmit }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (book) reset(book);
    else reset({ title: '', author: '', genre: '', publishedYear: '', status: 'Available' });
  }, [book, reset]);

  const internalSubmit = (data) => {
    if (book && book.id) {
      data.id = book.id;
      onSubmit(data, true);
    } else {
      onSubmit(data, false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth PaperProps={{ className: 'premium-dialog' }}>
      <DialogTitle className="premium-heading">{book ? 'Edit Book' : 'Add Book'}</DialogTitle>
      <DialogContent>
        <form id="book-form" onSubmit={handleSubmit(internalSubmit)}>
          <TextField
            className="premium-input"
            label="Title"
            fullWidth
            margin="normal"
            {...register('title', { required: 'Title is required' })}
            error={!!errors.title}
            helperText={errors.title?.message}
          />
          <TextField
            className="premium-input"
            label="Author"
            fullWidth
            margin="normal"
            {...register('author', { required: 'Author is required' })}
            error={!!errors.author}
            helperText={errors.author?.message}
          />
          <TextField
            className="premium-select"
            select
            label="Genre"
            fullWidth
            margin="normal"
            {...register('genre')}
          >
            <MenuItem value="">Select Genre</MenuItem>
            {genres.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
          </TextField>
          <TextField
            className="premium-input"
            label="Published Year"
            type="number"
            fullWidth
            margin="normal"
            {...register('publishedYear', {
              min: { value: 1900, message: 'Year must be >= 1900' },
              max: { value: new Date().getFullYear(), message: 'Year cannot be future' }
            })}
            error={!!errors.publishedYear}
            helperText={errors.publishedYear?.message}
          />
          <TextField
            className="premium-select"
            select
            label="Status"
            fullWidth
            margin="normal"
            {...register('status', { required: 'Status is required' })}
            error={!!errors.status}
            helperText={errors.status?.message}
          >
            {statuses.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </TextField>
        </form>
      </DialogContent>
      <DialogActions>
        <Button className="premium-btn-secondary" onClick={onClose}>Cancel</Button>
        <Button className="premium-btn-accent" type="submit" form="book-form">Save</Button>
      </DialogActions>
    </Dialog>
  );
};
export default BookFormModal;
