import { Router } from "express";
import {
  getAllBooks,
  getBookById,
  createBook,
} from "../controllers/books.controller.js";

const router = Router();

router.get("/books", getAllBooks);
router.get("/books/:id", getBookById);
router.post("/books", createBook);

export default router;