const labDb = db.getSiblingDB("studentDB");
const students = [
  { rollNo: "CSE101", name: "Aarav", age: 20, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 19, branch: "CSE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
];
const rollNumbers = students.map((student) => student.rollNo);
const labSampleFilter = { rollNo: { $in: rollNumbers } };

// Keep reruns predictable while limiting cleanup to the lab sample IDs.
labDb.students.deleteMany(labSampleFilter);
labDb.students.deleteOne({ rollNo: "CSE001" });

print("Inserting five student records:");
printjson(labDb.students.insertMany(students));

print("All five lab sample students:");
printjson(
  labDb.students.find(labSampleFilter).sort({ rollNo: 1 }).toArray()
);

print("Lab sample students older than 20:");
printjson(
  labDb.students
    .find({ ...labSampleFilter, age: { $gt: 20 } })
    .sort({ rollNo: 1 })
    .toArray()
);

print("Updating CSE102 age with $set:");
printjson(
  labDb.students.updateOne(
    { rollNo: "CSE102" },
    { $set: { age: 22 } }
  )
);
print("Updated student:");
printjson(labDb.students.findOne({ rollNo: "CSE102" }));

print("Deleting CSE104:");
printjson(labDb.students.deleteOne({ rollNo: "CSE104" }));

const remainingLabCount = labDb.students.countDocuments(labSampleFilter);
print("Final lab sample count (expected: 4): " + remainingLabCount);
printjson(
  labDb.students.find(labSampleFilter).sort({ rollNo: 1 }).toArray()
);
