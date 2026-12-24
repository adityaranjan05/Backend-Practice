import express from "express";
// import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

const booksData = [
  {
    "id": 1,
    "name": "Harry Potter",
    "available": false,
  },
  {
    "id": 2,
    "name": "Avengers",
    "available": true,
  },
  {
    "id": 3,
    "name": "Spiderman",
    "available": true,
  },
  {
    "id": 4,
    "name": "Last of us",
    "available": false,
  },
  {
    "id": 5,
    "name": "Wolverine",
    "available": true,
  },
]

app.use(express.json());

const libraryName = process.env.LIBRARY_NAME || "Community Library";

app.get('/', (req, res) => {
  res.json({
    message: `Welcome to the ${libraryName}`,
  });
});

app.get('/about', (req, res) => {
  res.send("This is a practice backend server.");
});

app.get('/books', (req, res) => {
  res.json(booksData);
})

app.get('/books/available', (req, res) => {
  const availBooks = booksData.filter((book) => book.available === true);
  res.json(availBooks);
})

app.listen(port, () => {
  console.log(`Server is ready at ${port}`);
})