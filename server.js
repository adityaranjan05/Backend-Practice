import express from "express";
// import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

const students_data = [
  {
    "id": 1,
    "name": "Aditya",
    "age": 19,
  },
  {
    "id": 2,
    "name": "Bhumi",
    "age": 19,
  },
  {
    "id": 3,
    "name": "Deeksha",
    "age": 19,
  },
  {
    "id": 4,
    "name": "Chinn",
    "age": 19,
  },
]

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: "Welcome to the server",
  });
});

app.get('/about', (req, res) => {
  res.send("This is a practice backend server.");
});

app.get('/students', (req, res) => {
  res.json(students_data)
});

app.post('/students', (req, res) => {
  const new_student = req.body;
  students_data.push(new_student);
  console.log("New Student added");  
})

app.listen(port, () => {
  console.log(`Server is ready at ${port}`);
})