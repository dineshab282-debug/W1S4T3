// Student management helpers intended for use with mongosh.
// Run this script after the main practice script or load it in the same session.

var studentCollection = db.getSiblingDB("college_db").getCollection("students");

function addStudent(studentDoc) {
  return studentCollection.insertOne(studentDoc);
}

function viewStudents() {
  return studentCollection.find().sort({ studentId: 1 }).toArray();
}

function searchStudent(studentId) {
  return studentCollection.findOne({ studentId: studentId });
}

function updateStudent(studentId, updateDoc) {
  return studentCollection.updateOne({ studentId: studentId }, { $set: updateDoc });
}

function deleteStudent(studentId) {
  return studentCollection.deleteOne({ studentId: studentId });
}

function runStudentMenu() {
  print("Student Management Menu");
  print("1. Add Student");
  print("2. View Students");
  print("3. Search Student");
  print("4. Update Student");
  print("5. Delete Student");
  print("Use the helper functions directly or connect a simple CLI on top of them.");
}

runStudentMenu();
