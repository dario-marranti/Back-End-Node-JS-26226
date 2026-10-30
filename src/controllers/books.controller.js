import * as booksModel from "../models/books.model.js";

export const getAllBooks = (req, res) => {
  const books = booksModel.findAllBooks();
  return res.json(books);
};

export const getBookById = (req, res) => {
  const book = booksModel.findBookById(req.params.id);
  if (!book) return res.status(404).json({ error: "Libro no encontrado" });
  return res.json(book);
};

export const createBook = (req, res) => {
  const { title, author, available = true } = req.body || {};

  if (!title || !author) {
    return res.status(422).json({ error: "Faltan title o author" });
  }

  const book = booksModel.createBook({ title, author, available });

  return res.status(201).json(book);
};