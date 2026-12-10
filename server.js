
const express = require('express');

const app = express();

app.use(express.json());

// Student details
let students = [
    { id: 1, name: "Amit", course: "AIML" },
    { id: 2, name: "Rashid", course: "CSE" },
    { id: 3, name: "Arhaan", course: "ECE" }
];

// 1. GET - Display all students
app.get('/students', (req, res) => {
    res.json(students);
});

// 2. POST - Add a new student
app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// 3. PUT - Update student details
app.put('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);

    const studentIndex = students.findIndex(
        student => student.id === studentId
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students[studentIndex].name = req.body.name;
    students[studentIndex].course = req.body.course;

    res.json({
        message: "Student updated successfully",
        student: students[studentIndex]
    });
});

// 4. DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);

    const studentIndex = students.findIndex(
        student => student.id === studentId
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

// Start server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
