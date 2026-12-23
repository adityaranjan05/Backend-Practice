import express from "express";
// import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.get('/', (req, res) => {
  res.json({
    message: "Server is ready."
  });
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is ready at ${port}`);
})