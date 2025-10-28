let name = prompt("Enter Your Name");
let age = Number(prompt("Enter Your Age"));
let marks = Number(prompt("Enter Your Marks"));
let grade=undefined;

if (marks >= 90 & marks <= 100) {
    grade = 'A'; 
} else if (marks >= 70 & marks < 90) {
    grade = "B";
} else if (marks >= 50 & marks < 70) {
    grade = "C";
} else if (marks >= 30 & marks < 50) {
    grade = "D";
} else {
    grade = "Fail";
};

if (marks >= 30 & marks <= 100) {
    console.log(`Congratulations! ${name} , Age = ${age} and Grade is : ${grade} `)
} else if (marks >= 0 & marks < 30) {
    console.log(`Hello! ${name} , Age = ${age} and Grade is : ${grade} , better luck next time `)
} else {
    console.log(`Hello! Mr = ${name} , Age = ${age} and Grade is : error! you've entered invalid marks `)
};



