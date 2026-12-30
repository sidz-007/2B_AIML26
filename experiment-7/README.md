# Experiment 7: MongoDB Database and Collection Setup

## Objective

Connect to MongoDB and create the studentDB database with a students collection. Insert one sample student so MongoDB persists the database.

## Prerequisites

- MongoDB Server is running locally.
- MongoDB Shell (mongosh) is installed.

## Run

From this folder, run:

    mongosh "mongodb://127.0.0.1:27017/studentDB" --file setup.js

The script is safe to rerun. It creates the collection only when missing and inserts the starter record only when its roll number is not already present.

## Expected checks

- Database: studentDB
- Collection: students
- Starter document: roll number CSE001, Aarav Sharma, age 20, branch CSE
- MongoDB generates the _id value.

## What the commands mean

getSiblingDB() selects the requested database, createCollection() creates the collection, insertOne() stores one document, and findOne() verifies it.
