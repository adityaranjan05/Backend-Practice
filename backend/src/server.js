import dotenv from "dotenv";
import connectDB from "./db/index.js";

dotenv.config({
  path: "./.env",
});

connectDB();




















// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import cors from "cors";

// dotenv.config();
// const app = express();
// const port = process.env.PORT || 3000;

// const booksData = [
//   {
//     id: 1,
//     title: "Harry Potter",
//     available: false,
//   },
//   {
//     id: 2,
//     title: "Avengers",
//     available: true,
//   },
//   {
//     id: 3,
//     title: "Spiderman",
//     available: true,
//   },
//   {
//     id: 4,
//     title: "Last of us",
//     available: false,
//   },
//   {
//     id: 5,
//     title: "Wolverine",
//     available: true,
//   },
// ];

// app.use(express.json());
// app.use(cors({origin: "http://localhost:5173"}))

// const libraryName = process.env.LIBRARY_NAME || "Community Library";

// const middleware = (req, res, next) => {
//   console.log(req.method);
//   console.log(req.url);
//   next();
// };

// app.use(middleware);

// app.get("/", (req, res) => {
//   res.json({
//     message: `Welcome to the ${libraryName}`,
//   });
// });

// app.get("/about", (req, res) => {
//   res.send("This is a practice backend server.");
// });

// app.get("/api/books", (req, res) => {
//   res.json(booksData);
// });

// app.get("/api/books/available", (req, res) => {
//   const availBooks = booksData.filter((book) => book.available === true);
//   res.json(availBooks);
// });

// app.listen(port, () => {
//   console.log(`Server is ready at ${port}`);
// });
