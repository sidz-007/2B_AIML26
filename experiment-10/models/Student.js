import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      uppercase: true,
      minlength: 3
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [16, "Age must be at least 16"],
      max: [100, "Age must be at most 100"]
    },
    branch: {
      type: String,
      required: [true, "Branch is required"],
      trim: true
    }
  },
  { timestamps: true }
);

studentSchema.index(
  { rollNo: 1 },
  {
    unique: true,
    partialFilterExpression: { rollNo: { $type: "string" } }
  }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
