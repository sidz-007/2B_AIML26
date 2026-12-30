# Experiment 9: Student REST API with Express and MongoDB

## Overview

This project implements the student CRUD API required by FSD Workshop-I Experiment 9. Express handles HTTP requests, Mongoose defines and validates student documents, and MongoDB stores the lab records in studentDB.students.

## Features and technology

- Node.js, Express, Mongoose, MongoDB, and dotenv
- POST /students, GET /students, PUT /students/:id, and DELETE /students/:id
- JSON request parsing and validation
- Useful 400, 404, and 409 responses
- Database connection completes before the server starts

## Prerequisites

- Node.js LTS and npm
- MongoDB Server running locally, or an Atlas URI
- Thunder Client or another HTTP API client

## Install and run

1. From this folder, run npm install.
2. Copy .env.example to .env.
3. For local MongoDB, use MONGODB_URI=mongodb://127.0.0.1:27017/studentDB.
4. Start the API with npm run dev or npm start.
5. The terminal should print MongoDB connected and API running on port 3000.

.env is ignored by Git. Do not add database passwords or other secrets to source files or screenshots.

## API endpoint checks

| Method | URL | JSON body | Expected result |
|---|---|---|---|
| POST | http://localhost:3000/students | {"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"} | 201 and created student with _id |
| GET | http://localhost:3000/students | none | 200 and an array of lab student documents |
| PUT | http://localhost:3000/students/<id> | {"age":21} | 200 and updated student |
| DELETE | http://localhost:3000/students/<id> | none | 200 and {"message":"Student deleted"} |

Use the _id returned by POST for the PUT and DELETE URLs. In Thunder Client, select JSON as the request body type for POST and PUT.

## Additional checks

- GET http://localhost:3000/ returns {"message":"Student API is running"}.
- GET http://localhost:3000/health returns {"status":"ok"}.
- Invalid IDs return 400; missing students return 404.
- The API filters to records that have the rollNo field, preserving older records already in the collection.
