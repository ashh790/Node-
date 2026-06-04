//Read file

const fs=require('fs');
// fs.readFile("./student.txt",(err,data) => {
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log(data.toString());
//     }
// });

//Write file

// const fs=require('fs');
// fs.writeFile("./student.txt",(err,data) => {
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("File written successfully");
//     }
// });

//update file

fs.appendFile("./student.txt","HEllo Ash",(err) => {
    if(err){
        console.log(err);
    }
    else{
        console.log("File updated successfully");
    }
});