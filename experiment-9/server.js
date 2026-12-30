import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import Student from "./models/Student.js";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/", (_request, response) => {
  response.status(200).json({ message: "Student API is running" });
});

app.get("/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});

app.post("/students", async (request, response, next) => {
  try {
    const student = await Student.create(request.body);
    response.status(201).json(student);
  } catch (error) {
    next(error);
  }
});

app.get("/students", async (_request, response, next) => {
  try {
    const students = await Student.find({
      rollNo: { $type: "string" }
    }).sort({ rollNo: 1 });
    response.status(200).json(students);
  } catch (error) {
    next(error);
  }
});

app.put("/students/:id", async (request, response, next) => {
  try {
    if (!mongoose.isValidObjectId(request.params.id)) {
      return response.status(400).json({ message: "Invalid student ID" });
    }

    const allowedFields = ["rollNo", "name", "age", "branch"];
    const updates = {};
    for (const field of allowedFields) {
      if (Object.hasOwn(request.body ?? {}, field)) {
        updates[field] = request.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return response.status(400).json({
        message: "Provide at least one student field to update"
      });
    }

    const student = await Student.findOneAndUpdate(
      {
        _id: request.params.id,
        rollNo: { $type: "string" }
      },
      updates,
      { returnDocument: "after", runValidators: true }
    );

    if (!student) {
      return response.status(404).json({ message: "Student not found" });
    }
    response.status(200).json(student);
  } catch (error) {
    next(error);
  }
});

app.delete("/students/:id", async (request, response, next) => {
  try {
    if (!mongoose.isValidObjectId(request.params.id)) {
      return response.status(400).json({ message: "Invalid student ID" });
    }

    const student = await Student.findOneAndDelete({
      _id: request.params.id,
      rollNo: { $type: "string" }
    });
    if (!student) {
      return response.status(404).json({ message: "Student not found" });
    }
    response.status(200).json({ message: "Student deleted" });
  } catch (error) {
    next(error);
  }
});

app.use((error, _request, response, next) => {
  if (response.headersSent) {
    return next(error);
  }

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return response.status(400).json({ message: "Request body must be valid JSON" });
  }
  if (error.name === "ValidationError" || error.name === "CastError") {
    return response.status(400).json({ message: error.message });
  }
  if (error.code === 11000) {
    return response.status(409).json({ message: "Roll number already exists" });
  }

  console.error(error);
  return response.status(500).json({ message: "Internal server error" });
});

const port = Number(process.env.PORT || 3000);
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error("MONGODB_URI is missing. Copy .env.example to .env and set it.");
  process.exitCode = 1;
} else {
  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
    app.listen(port, () => {
      console.log("API running on port " + port);
    });
  } catch (error) {
    console.error("Could not connect to MongoDB:", error.message);
    process.exitCode = 1;
  }
}

