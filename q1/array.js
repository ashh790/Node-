let students = ["Rahul", "Amit", "Priya"];

console.log("Original Array:");
console.log(students);

// Add element
students.push("Ash");

console.log("After Adding:");
console.log(students);

// Remove element
students.pop();

console.log("After Removing:");
console.log(students);

// Display all elements
students.forEach(student => {
    console.log(student);
});