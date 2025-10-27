// app.js
const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const app = express();
app.use(express.json());

const DATA = path.join(__dirname, 'data', 'books.json');

async function readBooks() {
  const raw = await fs.readFile(DATA, 'utf8');
  return JSON.parse(raw);
}
async function writeBooks(books) {
  await fs.writeFile(DATA, JSON.stringify(books, null, 2));
}

app.get('/books', async (req, res) => {
  const books = await readBooks();
  res.json(books);
});

app.get('/books/:id', async (req, res) => {
  const books = await readBooks();
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ error: 'not found' });
  res.json(book);
});

app.post('/books', async (req, res) => {
  const books = await readBooks();
  const id = books.length ? Math.max(...books.map(b=>b.id)) + 1 : 1;
  const newBook = { id, ...req.body };
  books.push(newBook);
  await writeBooks(books);
  res.status(201).json(newBook);
});

app.put('/books/:id', async (req, res) => {
  const books = await readBooks();
  const idx = books.findIndex(b => b.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  books[idx] = { ...books[idx], ...req.body };
  await writeBooks(books);
  res.json(books[idx]);
});

app.delete('/books/:id', async (req, res) => {
  let books = await readBooks();
  books = books.filter(b => b.id !== parseInt(req.params.id));
  await writeBooks(books);
  res.status(204).end();
});

app.get('/health', (_, res) => res.send('Catalog Service OK'));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Catalog service listening on ${PORT}`));
