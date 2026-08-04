// Mongoose ODM example.
// Install with: npm install mongoose
// Run with: node mongoose_student.js

const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  department: { type: String, required: true },
  age: { type: Number, min: 16, max: 40 },
  email: { type: String, required: true, unique: true },
  marks: { type: Number, min: 0, max: 100 }
}, { timestamps: true });

const Student = mongoose.model("Student", studentSchema);

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/college_db", {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });

  await Student.deleteMany({});

  const created = await Student.create({
    studentId: "M001",
    name: "Mason Green",
    department: "CSE",
    age: 20,
    email: "mason@example.com",
    marks: 92
  });

  const allStudents = await Student.find({}).lean();
  console.log("All students:", allStudents);

  await Student.findOneAndUpdate(
    { studentId: "M001" },
    { $set: { department: "IT" } },
    { new: true }
  );

  await Student.findOneAndDelete({ studentId: "M001" });

  console.log("Mongoose CRUD example completed.");
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
