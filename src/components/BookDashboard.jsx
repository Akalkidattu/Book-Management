import React, { useEffect, useState } from 'react';
import {
  Container, Typography, Button, Box, TextField, Select, MenuItem,
  Table, TableHead, TableRow, TableCell, TableBody, Pagination,
  Snackbar, Alert, Dialog, DialogTitle, DialogContent, DialogActions,
  Paper
} from '@mui/material';

import { fetchBooks, addBook, updateBook, deleteBook } from '../api/bookApi';
import BookFormModal from './BookFormModal';
import { useAuth } from '../App';

const genres = ['Fiction', 'Nonfiction', 'Science', 'Fantasy'];
const statuses = ['Available', 'Issued'];

const BookDashboard = () => {
  const { user } = useAuth();

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [editBook, setEditBook] = useState(null);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState(null);
  const [toast, setToast] = useState({ open: false, message: '', severity: '' });

  const itemsPerPage = 10;

  const loadBooks = async () => {
    try {
      let data = await fetchBooks();
      data = data.filter(b =>
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase())
      );
      if (genreFilter) data = data.filter(b => b.genre === genreFilter);
      if (statusFilter) data = data.filter(b => b.status === statusFilter);
      setBooks(data);
    } catch {
      setToast({ open: true, message: 'Error loading books', severity: 'error' });
    }
  };

  useEffect(() => { loadBooks(); }, [search, genreFilter, statusFilter]);

  const paginatedBooks = books.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const pagesCount = Math.ceil(books.length / itemsPerPage);

  const handleAdd = () => { setEditBook(null); setFormModalOpen(true); };
  const handleEdit = (book) => { setEditBook(book); setFormModalOpen(true); };
  const handleDeleteClick = (book) => { setBookToDelete(book); setDeleteDialogOpen(true); };

  const handleDeleteConfirm = async () => {
    try {
      await deleteBook(bookToDelete.id);
      setToast({ open: true, message: 'Book deleted', severity: 'success' });
      setDeleteDialogOpen(false);
      loadBooks();
    } catch {
      setToast({ open: true, message: 'Failed to delete book', severity: 'error' });
    }
  };

  const handleModalSubmit = async (data, isEdit) => {
    try {
      if (isEdit) {
        await updateBook(data.id, data);
        setToast({ open: true, message: 'Book updated', severity: 'success' });
      } else {
        await addBook(data);
        setToast({ open: true, message: 'Book added', severity: 'success' });
      }
      setFormModalOpen(false);
      loadBooks();
    } catch {
      setToast({ open: true, message: 'Operation failed', severity: 'error' });
    }
  };

  return (
    <Container maxWidth="md">
      <Typography className="premium-dashboard-title">
        Welcome, {user.username}! Book Dashboard
      </Typography>
      <Paper className="premium-card">
        <Box display="flex" flexWrap="wrap" gap={3} alignItems="center">
          <TextField
            className="premium-input"
            style={{ width: 280 }}
            variant="outlined"
            label="Search by Title or Author"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <Select
            className="premium-select"
            displayEmpty
            value={genreFilter}
            onChange={e => setGenreFilter(e.target.value)}
            style={{ minWidth: 160 }}
            variant="outlined"
          >
            <MenuItem value="">All Genres</MenuItem>
            {genres.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
          </Select>
          <Select
            className="premium-select"
            displayEmpty
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            style={{ minWidth: 160 }}
            variant="outlined"
          >
            <MenuItem value="">All Status</MenuItem>
            {statuses.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </Select>
          <Button className="premium-btn-accent" onClick={handleAdd}>
            Add Book
          </Button>
        </Box>
      </Paper>
      <Paper className="premium-card" style={{ padding: 0, marginBottom: '24px' }}>
        <Table>
          <TableHead>
            <TableRow>
              {['Title', 'Author', 'Genre', 'Published Year', 'Status', 'Actions'].map(th =>
                <TableCell className="premium-table-header" key={th}>{th}</TableCell>
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedBooks.map(book => (
              <TableRow className="premium-table-row" key={book.id}>
                <TableCell>{book.title}</TableCell>
                <TableCell>{book.author}</TableCell>
                <TableCell>{book.genre || '-'}</TableCell>
                <TableCell>{book.publishedYear || '-'}</TableCell>
                <TableCell>{book.status}</TableCell>
                <TableCell align="right">
                  <Button size="small" className="premium-btn-secondary" onClick={() => handleEdit(book)}>Edit</Button>
                  <Button size="small" color="error" className="premium-btn-secondary" onClick={() => handleDeleteClick(book)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
            {!paginatedBooks.length && (
              <TableRow>
                <TableCell colSpan={6} align="center" style={{ padding: 32 }}>
                  No books found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
      <Box mt={4} display="flex" justifyContent="center">
        <Pagination
          count={pagesCount}
          page={page}
          onChange={(_, val) => setPage(val)}
          color="primary"
          size="large"
          shape="rounded"
        />
      </Box>
      <BookFormModal
        open={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        book={editBook}
        onSubmit={handleModalSubmit}
      />
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} PaperProps={{ className: 'premium-dialog' }}>
        <DialogTitle className="premium-heading">Confirm Delete</DialogTitle>
        <DialogContent>Are you sure you want to delete "{bookToDelete?.title}"?</DialogContent>
        <DialogActions>
          <Button className="premium-btn-secondary" onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button color="error" className="premium-btn-main" onClick={handleDeleteConfirm}>Delete</Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={toast.open}
        autoHideDuration={3500}
        onClose={() => setToast(t => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert className="premium-snackbar" severity={toast.severity} onClose={() => setToast(t => ({ ...t, open: false }))}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default BookDashboard;
