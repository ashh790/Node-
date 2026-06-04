const mongoose = require('mongoose');
const { connectdb } = require('./db');

const studentSchema = new mongoose.Schema({
    id: Number,
    name: String,
    email: String,
    course: String,
    age: Number,
    city: String,
    fees: Number,
    isActive: Boolean
});

const studentModel = mongoose.model("Student", studentSchema);

connectdb();

async function InsertInfo() {
    try {
        const result = await studentModel.insertMany([
            {
                id: 1,
                name: "Ash",
                email: "ash@gmail.com",
                course: "MERN",
                age: 21,
                city: "Mumbai",
                fees: 50000,
                isActive: true
            },
            {
                id: 2,
                name: "Rahul",
                email: "rahul@gmail.com",
                course: "Java",
                age: 22,
                city: "Pune",
                fees: 40000,
                isActive: true
            },
            {
                id: 3,
                name: "Priya",
                email: "priya@gmail.com",
                course: "Python",
                age: 20,
                city: "Nashik",
                fees: 35000,
                isActive: false
            }
        ]);

        console.log("Data Added");
        console.log(result);

    } catch (err) {
        console.log(err);
    }
}

async function ViewStudents() {
    try {
        const data = await studentModel.find();

        console.log("\nAll Students:");
        console.log(data);

    } catch (err) {
        console.log(err);
    }
}

async function updateStudents() {
    try {
        const result = await studentModel.updateOne(
            { id: 1 },
            { $set: { fees: 55000 } }
        );

        console.log("\nData Updated");
        console.log(result);

    } catch (err) {
        console.log(err);
    }
}

async function deleteStudents() {
    try {
        const result = await studentModel.deleteMany({
            id: { $in: [2, 3] }
        });

        console.log("\nData Deleted");
        console.log(result);

    } catch (err) {
        console.log(err);
    }
}

async function main() {
    console.log("Main Running");

    await InsertInfo();
    await ViewStudents();
    await updateStudents();
    await deleteStudents();

    console.log("\nFinal Students:");

    const data = await studentModel.find();
    console.log(data);
}

setTimeout(() => {
    main();
}, 2000);