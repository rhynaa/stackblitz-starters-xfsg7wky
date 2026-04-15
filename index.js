const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let students = [
  { id: 1, name: 'John Doe', age: 21, grade: 'A' },
  { id: 2, name: 'Jane Smith', age: 22, grade: 'B' },
  { id: 3, name: 'Alice Brown', age: 20, grade: 'A' },
  { id: 4, name: 'Bob Johnson', age: 23, grade: 'C' },
  { id: 5, name: 'Charlie Davis', age: 20, grade: 'B' },
];

app.get('/api/students', (req, res) => {
  res.status(200).json(students);
});

app.get('/api/students/:id', (req, res) => {
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  res.status(200).json(student);
});

app.post('/api/students', (req, res) => {
  const { name, age, grade } = req.body;
  const newStudent = {
    id: students.length + 1,
    name,
    age,
    grade,
  };
  students.push(newStudent);
  res.status(201).json({
    message: 'Student added successfully',
    student: newStudent,
  });
});

app.put('/api/students/:id', (req, res) => {
  const { name, age, grade } = req.body;
  const studentIndex = students.findIndex(
    (s) => s.id === parseInt(req.params.id)
  );

  if (studentIndex === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const updatedStudent = { ...students[studentIndex], name, age, grade };
  students[studentIndex] = updatedStudent;

  res.status(200).json({
    message: 'Student updated successfully',
    student: updatedStudent,
  });
});

app.delete('/api/students/:id', (req, res) => {
  const studentIndex = students.findIndex(
    (s) => s.id === parseInt(req.params.id)
  );

  if (studentIndex === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }

  students.splice(studentIndex, 1);
  res.status(200).json({ message: 'Student deleted successfully' });
});

app.get('/api/students/age/:age', (req, res) => {
  const age = parseInt(req.params.age);
  const filteredStudents = students.filter((s) => s.age === age);

  if (filteredStudents.length === 0) {
    return res.status(404).json({ message: 'No students found with this age' });
  }

  res.status(200).json(filteredStudents);
});

app.get('/api/students/grade/:grade', (req, res) => {
  const grade = req.params.grade.toUpperCase();
  const filteredStudents = students.filter((s) => s.grade === grade);

  if (filteredStudents.length === 0) {
    return res
      .status(404)
      .json({ message: 'No students found with this grade' });
  }

  res.status(200).json(filteredStudents);
});

app.get('/api/students/top', (req, res) => {
  const topStudents = students.filter((s) => s.grade === 'A');
  res.status(200).json(topStudents);
});

app.get('/api/students/search', (req, res) => {
  const { name } = req.query;
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(name.toLowerCase())
  );

  if (filteredStudents.length === 0) {
    return res.status(404).json({ message: 'No students found' });
  }

  res.status(200).json(filteredStudents);
});

app.get('/api/students/random', (req, res) => {
  const randomStudent = students[Math.floor(Math.random() * students.length)];
  res.status(200).json(randomStudent);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
