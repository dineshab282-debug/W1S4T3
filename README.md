# MongoDB College Practice Project

This workspace contains MongoDB practice scripts for the requested tasks:

- Task 1: default databases and database creation
- Task 2: collections and CRUD create operations
- Task 3: read queries
- Task 4: update operations
- Task 5: delete operations
- Task 6: menu-style student CRUD helpers
- Task 7: aggregation pipeline examples
- Task 8: indexing and performance comparison
- Task 9: Mongoose ODM example
- Task 10: mini college management example

## Run the main practice script

1. Start MongoDB locally:
   - `mongod --dbpath C:\data\db --logpath C:\data\log\mongod.log --bind_ip 127.0.0.1`
2. Run the script:
   - `mongosh mongodb://127.0.0.1:27017/college_db practice.js`

## Files

- `mongo_practice.js`: full walkthrough of Tasks 1-8
- `student_management.js`: student CRUD helpers for Task 6
- `college_management.js`: mini college management example for Task 10
- `mongoose_student.js`: Mongoose schema, model, and CRUD example for Task 9
