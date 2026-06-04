//For Loop

// for (let i = 1; i <= 50; i++) {
//     console.log(i);
// }

//While Loop

let i = 1;

while(i<=50){
    console.log(i);
    i++;
}

//For each 

let numbers = [];

for (let i = 1; i <= 50; i++) {
    numbers.push(i);
}

numbers.forEach(num => {
    console.log(num);
});