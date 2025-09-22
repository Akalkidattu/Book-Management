import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/books';

export async function fetchBooks() {
  const res = await axios.get(API_BASE_URL);
  return res.data;
}

export async function addBook(book) {
  const res = await axios.post(API_BASE_URL, book);
  return res.data;
}

export async function updateBook(id, book) {
  await axios.put(`${API_BASE_URL}/${id}`, book);
}

export async function deleteBook(id) {
  await axios.delete(`${API_BASE_URL}/${id}`);
}
