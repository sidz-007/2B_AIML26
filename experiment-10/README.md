# Experiment 10: Version Control and GitHub Submission

## Project overview

This repository contains the Experiment 9 student REST API built with Node.js, Express, Mongoose, and MongoDB. It is organized with a model file, package metadata, setup instructions, and a secret-safe Git ignore file.

## Folder structure

    experiment-10/
      models/
        Student.js
      .env.example
      .gitignore
      package.json
      package-lock.json
      README.md
      server.js

The local .env file and node_modules folder are excluded from Git. The MongoDB URI in .env.example points to a local server and contains no credentials.

## Install and run

1. Install dependencies with npm install.
2. Copy .env.example to .env.
3. Start MongoDB Server.
4. Start the API with npm start.
5. Test the four routes with Thunder Client using the examples below.

## API endpoints

| Method | URL | JSON body | Expected result |
|---|---|---|---|
| POST | http://localhost:3000/students | {"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"} | 201 and created student with _id |
| GET | http://localhost:3000/students | none | 200 and an array |
| PUT | http://localhost:3000/students/<id> | {"age":21} | 200 and updated student |
| DELETE | http://localhost:3000/students/<id> | none | 200 and deletion confirmation |

Use the _id returned by POST for PUT and DELETE. Record method, URL, request body, status, and response in the lab record.

## GitHub submission

This folder is already a local Git repository with an initial commit on main. Create an empty repository on GitHub without adding a README or .gitignore. Then, from this folder, connect and push it:

    git remote add origin <your-empty-repository-url>
    git push -u origin main

Before pushing, verify the files and ignored secrets:

    git status --short
    git check-ignore -v .env

The .env file and node_modules must not appear in the GitHub repository. Do not include MongoDB passwords, API keys, or other credentials in the README or screenshots.
