// Mini project: college management database.
var collegeDb = db.getSiblingDB("college_db");

var students = collegeDb.getCollection("students");
collegeDb.createCollection("faculty");
collegeDb.createCollection("courses");
collegeDb.createCollection("departments");
var faculty = collegeDb.getCollection("faculty");
var courses = collegeDb.getCollection("courses");
var departments = collegeDb.getCollection("departments");

students.insertMany([
  { studentId: "S201", name: "Mia Patel", department: "CSE", age: 19, email: "mia@example.com", marks: 88 },
  { studentId: "S202", name: "Noah Brooks", department: "EEE", age: 21, email: "noah@example.com", marks: 77 }
]);

faculty.insertMany([
  { facultyId: "F101", name: "Dr. Rao", department: "CSE", email: "rao@example.com" },
  { facultyId: "F102", name: "Prof. Khan", department: "EEE", email: "khan@example.com" }
]);

courses.insertMany([
  { courseId: "C101", name: "Database Systems", department: "CSE", credits: 4 },
  { courseId: "C102", name: "Signals and Systems", department: "EEE", credits: 3 }
]);

departments.insertMany([
  { departmentId: "D01", name: "Computer Science", head: "Dr. Rao" },
  { departmentId: "D02", name: "Electrical Engineering", head: "Prof. Khan" }
]);

print("College management collections created and seeded.");
printjson(students.find().toArray());
printjson(faculty.find().toArray());
printjson(courses.find().toArray());
printjson(departments.find().toArray());

print("Aggregation report: average marks per department");
printjson(students.aggregate([
  { $group: { _id: "$department", averageMarks: { $avg: "$marks" } } },
  { $sort: { averageMarks: -1 } }
]).toArray());
