//grade.js - grade for a score from 0-100
const score = 91;
let grade;

if (score >= 90) {
    grade = "A";
}
else if (score >= 70) {
    grade = "B";
}
else if (score >= 60) {
    grade = "C";
}
else if (score >= 50) {
    grade = "D";
}
else {grade = "F";}

const result = score >=50 ? "Passed" : "Not passed";
console.log(result);

switch (grade) {
    case 'A':
        console.log("You passed the exam with an A");
        break;
    case 'B':
        console.log("You passed the exam with a B");
        break;
    case 'C':
        console.log("You passed the exam with a C");
        break;
    case 'D':
        console.log("You passed the exam with a D");
        break;
    default:
        console.log("You failed the exam");      
}