const books = [
  {
    id: 1,
    title: "El principito",
    author: "Antoine de Saint-Exupéry",
    available: true,
  },
  { id: 2, title: "Clean Code", author: "Robert C. Martin", available: false },
  { id: 3, title: "Ficciones", author: "Jorge Luis Borges", available: true },
];

export const findAllBooks = () => books;

export const findBookById = (id) => books.find((book) => book.id === Number(id));

export const createBook = ({ title, author, available = true }) => {
  const book = { id: books.length + 1, title, author, available };
  books.push(book);
  return book;
};