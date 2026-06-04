# Core JavaScript, Node.js and MongoDB Assignment

## Overview

This project demonstrates fundamental concepts of JavaScript, Node.js, built-in Node modules, NPM packages, and MongoDB CRUD operations using Mongoose.

The assignment covers variables, loops, arrays, Node.js modules, file handling, package management, and database operations.

---

## Technologies Used

* JavaScript (ES6)
* Node.js
* MongoDB
* Mongoose
* Nodemon
* File System Module (fs)
* Operating System Module (os)

---

## Assignment Tasks

### 1. Variables and Console Output

Created a Node.js program to:

* Store name, age, and city in variables
* Display values using `console.log()`

#### Concepts Covered

* Variables
* Data Types
* Console Output

---

### 2. Loop Programs

Displayed numbers from 1 to 50 using:

* For Loop
* While Loop
* forEach Loop

#### Concepts Covered

* Iteration
* Looping Statements
* Array Traversal

---

### 3. Array Operations

Performed basic array operations:

* Add Elements
* Remove Elements
* Display Elements

#### Concepts Covered

* Arrays
* push()
* pop()
* forEach()

---

### 4. OS Module

Used Node.js OS Module to display:

* Hostname
* Platform
* CPU Architecture
* Total Memory

#### Concepts Covered

* Built-in Node.js Modules
* System Information Retrieval

---

### 5. File System Module

Created and managed a file named `student.txt`.

Operations performed:

* Create File
* Write Student Information
* Read File Data

#### Concepts Covered

* fs Module
* File Creation
* File Reading
* File Writing

---

### 6. NPM and Nodemon

Installed and configured Nodemon.

#### Features

* Automatic server restart on file changes
* Faster development workflow

#### Commands

```bash
npm install nodemon --save-dev
npx nodemon app.js
```

---

### 7. MongoDB CRUD Operations

Created a Student Management System using MongoDB and Mongoose.

#### Student Schema

| Field    | Type    |
| -------- | ------- |
| id       | Number  |
| name     | String  |
| email    | String  |
| course   | String  |
| age      | Number  |
| city     | String  |
| fees     | Number  |
| isActive | Boolean |

---

### CRUD Operations

#### Create

Inserted multiple student records into MongoDB.

#### Read

Retrieved and displayed all student records.

#### Update

Updated student information such as fees.

#### Delete

Deleted multiple student records using query conditions.

---

## Project Structure

```text
nodee/
│
├── package.json
├── package-lock.json
│
├── q1/
│   ├── app.js
│   ├── db.js
│   ├── variables.js
│   ├── loops.js
│   ├── array.js
│   ├── osmodule.js
│   ├── filesystem.js
│   └── student.txt
│
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Install Mongoose:

```bash
npm install mongoose
```

Install Nodemon:

```bash
npm install nodemon --save-dev
```

---

## Running the Project

Run JavaScript Programs:

```bash
node variables.js
node loops.js
node array.js
node osmodule.js
node filesystem.js
```

Run MongoDB CRUD Project:

```bash
node app.js
```

Run with Nodemon:

```bash
npx nodemon app.js
```

---

## Learning Outcomes

* JavaScript Fundamentals
* Variables and Data Types
* Loops and Arrays
* Node.js Modules
* File Handling
* Package Management with NPM
* Nodemon Usage
* MongoDB Integration
* Mongoose Schema Design
* CRUD Operations
* Async/Await
* Error Handling using Try-Catch

---

## Author

**Ashraf Dalal**
