import express from "express";
import booksRouter from "./src/routes/books.router.js";
import categoriesRouter from "./src/routes/categories.router.js";
import productsRouter from "./src/routes/products.router.js";

const app = express();

app.use(express.json());

app.use("/api", booksRouter);
app.use("/api", categoriesRouter);
app.use("/api", productsRouter);

app.use((req, res) => res.status(404).json({ error: "Ruta no encontrada" }));

app.listen(3000, () => console.log("http://localhost:3000"));