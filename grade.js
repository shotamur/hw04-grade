// this program evaluates if student can pass with their grade
const score = 100;
let grade;
if(score === 100){
    grade = "A+";
} else if(score >= 91){
    grade = "A";
} else if(score >= 81){
    grade = "B";
} else if(score >= 71){
    grade = "C";
} else if(score >= 61){
    grade = "D";
} else if(score >= 51){
    grade = "E";
} else if(score < 51){
    grade = "F";
} 
const passingStatus = score >= 51 ? "passed" : "not passed"

//print results
console.log(`Your score: ${score}`);
console.log(`Your final grade: ${grade}`);
console.log("Your status: " + passingStatus);

//encouragement message
switch(grade){
    case "A+":
        console.log("Brilliant!");
        break;
    case "A":
        console.log("Excellent!");
        break;
    case "B":
        console.log("Good!");
        break;
    case "C":
        console.log("You can do better!");
        break;
    case "D":
        console.log("Do not give up!");
        break;
    case "E":
        console.log("This is the edge!");
        break;
    case "F":
        console.log("Better luck next year!");
        break;
    default:
        console.log("Does not seem the right score.");     
}


