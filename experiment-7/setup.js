const labDb = db.getSiblingDB("studentDB");

if (!labDb.getCollectionNames().includes("students")) {
  print("Creating students collection...");
  printjson(labDb.createCollection("students"));
} else {
  print("Collection students already exists.");
}

const starterStudent = {
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
};

let student = labDb.students.findOne({ rollNo: starterStudent.rollNo });
if (!student) {
  const result = labDb.students.insertOne(starterStudent);
  student = labDb.students.findOne({ _id: result.insertedId });
  print("Inserted starter student:");
} else {
  print("Starter student already exists:");
}
printjson(student);

print("Database names:");
printjson(db.adminCommand({ listDatabases: 1, nameOnly: true }).databases.map((item) => item.name));

print("Collections in studentDB:");
printjson(labDb.getCollectionNames());

