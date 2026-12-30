# Experiment 8: MongoDB CRUD Operations Using mongosh

## Objective

Insert five student records, find lab records with age greater than 20, update one age with $set, delete one student, and verify the four remaining lab records.

## Run

Run Experiment 7 once first. From this folder, run:

    mongosh "mongodb://127.0.0.1:27017/studentDB" --file crud.js

The database already contained four older records with name, age, and course fields. The script preserves those records and limits its insert, query, update, delete, and final count to the five sample roll numbers used in this experiment. The students collection therefore has eight total documents after the script: four older records and four remaining lab sample records.

## Operations and expected results

- insertMany() inserts five sample records.
- find() with age greater than 20 returns CSE102, CSE103, and CSE105 before the update.
- updateOne() changes CSE102 age from 21 to 22 using $set.
- deleteOne() deletes CSE104.
- The lab sample set ends with four documents. Exact output includes MongoDB-generated _id values.
