print("=== Task 1: Explore default MongoDB databases ===");
var adminDb = db.getSiblingDB("admin");
var dbList = adminDb.runCommand({ listDatabases: 1 });
print("Available databases:");
printjson(dbList.databases.map(function (d) { return d.name; }));

print("\nPurpose of default databases:");
print("- admin: authentication and user-management data");
print("- config: sharding and cluster metadata");
print("- local: replication and local-only metadata");

var collegeDb = db.getSiblingDB("college_db");
collegeDb.createCollection("students");
print("Created database: college_db");

print("\n=== Task 2: Create collection and insert documents ===");
var students = collegeDb.getCollection("students");
students.drop();
collegeDb.createCollection("students");
students = collegeDb.getCollection("students");

var oneStudent = {
  studentId: "S101",
  name: "Alice Johnson",
  department: "CSE",
  age: 20,
  email: "alice@example.com",
  marks: 85
};

var manyStudents = [
  { studentId: "S102", name: "Bob Smith", department: "ECE", age: 21, email: "bob@example.com", marks: 76 },
  { studentId: "S103", name: "Carol Davis", department: "CSE", age: 19, email: "carol@example.com", marks: 91 },
  { studentId: "S104", name: "David Lee", department: "MECH", age: 22, email: "david@example.com", marks: 68 },
  { studentId: "S105", name: "Eva Wilson", department: "CSE", age: 20, email: "eva@example.com", marks: 89 },
  { studentId: "S106", name: "Frank Moore", department: "CSE", age: 21, email: "frank@example.com", marks: 74 },
  { studentId: "S107", name: "Grace Kim", department: "CSE", age: 20, email: "grace@example.com", marks: 95 },
  { studentId: "S108", name: "Henry Brown", department: "ECE", age: 23, email: "henry@example.com", marks: 60 },
  { studentId: "S109", name: "Ivy Chen", department: "CSE", age: 20, email: "ivy@example.com", marks: 83 }
];

students.insertOne(oneStudent);
students.insertMany(manyStudents);
print("Total students inserted:", students.countDocuments());

print("\n=== Task 3: Read documents ===");
print("All students:");
printjson(students.find().sort({ studentId: 1 }).toArray());

print("Students from CSE:");
printjson(students.find({ department: "CSE" }).toArray());

print("Students with marks above 80:");
printjson(students.find({ marks: { $gt: 80 } }).toArray());

print("Find one student by studentId:");
printjson(students.findOne({ studentId: "S101" }));

print("\n=== Task 4: Update documents ===");
students.updateOne({ studentId: "S101" }, { $set: { department: "IT" } });
students.updateOne({ studentId: "S101" }, { $inc: { marks: 5 } });
students.updateMany({ department: "ECE" }, { $set: { department: "EEE" } });
print("Updated S101 department and marks, and moved ECE students to EEE.");
printjson(students.find({ studentId: "S101" }).toArray());

print("\n=== Task 5: Delete documents ===");
students.deleteOne({ studentId: "S108" });
students.deleteMany({ department: "MECH" });
students.deleteMany({ marks: { $lt: 35 } });
print("Remaining students:");
printjson(students.find().sort({ studentId: 1 }).toArray());

print("\n=== Task 6: Student management helpers ===");
function addStudent(studentDoc) {
  return students.insertOne(studentDoc);
}

function viewStudents() {
  return students.find().sort({ studentId: 1 }).toArray();
}

function searchStudent(studentId) {
  return students.findOne({ studentId: studentId });
}

function updateStudent(studentId, updateDoc) {
  return students.updateOne({ studentId: studentId }, { $set: updateDoc });
}

function deleteStudent(studentId) {
  return students.deleteOne({ studentId: studentId });
}

print("Helper functions created:");
print("- addStudent(studentDoc)");
print("- viewStudents()");
print("- searchStudent(studentId)");
print("- updateStudent(studentId, updateDoc)");
print("- deleteStudent(studentId)");

print("\n=== Task 7: Aggregation pipeline ===");
var aggregationResult = students.aggregate([
  { $group: { _id: "$department", averageMarks: { $avg: "$marks" }, highestMarks: { $max: "$marks" }, studentCount: { $sum: 1 } } },
  { $sort: { studentCount: -1 } }
]).toArray();
printjson(aggregationResult);

var departmentsWithMoreThanFive = students.aggregate([
  { $group: { _id: "$department", studentCount: { $sum: 1 } } },
  { $match: { studentCount: { $gt: 5 } } },
  { $project: { _id: 0, department: "$_id", studentCount: 1 } }
]).toArray();
print("Departments with more than five students:");
printjson(departmentsWithMoreThanFive);

print("\n=== Task 8: Indexing ===");
var beforeIndex = students.find({ name: "Alice Johnson" }).explain("executionStats");
print("Before index:");
printjson({ totalDocsExamined: beforeIndex.executionStats.totalDocsExamined, totalKeysExamined: beforeIndex.executionStats.totalKeysExamined, executionTimeMillis: beforeIndex.executionStats.executionTimeMillis });

students.createIndex({ name: 1 });
students.createIndex({ email: 1 });
print("Created indexes on name and email.");

var afterIndex = students.find({ name: "Alice Johnson" }).explain("executionStats");
print("After index:");
printjson({ totalDocsExamined: afterIndex.executionStats.totalDocsExamined, totalKeysExamined: afterIndex.executionStats.totalKeysExamined, executionTimeMillis: afterIndex.executionStats.executionTimeMillis });

print("\nMongoDB practice script completed.");
