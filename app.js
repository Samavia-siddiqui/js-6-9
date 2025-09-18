// ASSIGNMENT NUMBER 6-9

// QUESTION NO 1
// 1. Write a program to take a number in a variable, do the required arithmetic to display the following result in your browser:
// Assigning Value to "a" and simply showing it in browser
let a = 10 
document.write(`The value of a is ${a}</br>`)
document.write(`<hr>`)
// Using preincrement 
a = ++a
document.write(`The value of ++a is ${a}</br>`)
document.write(`Now the value of a is ${a}</br>`)
// Using post increment
document.write(`The value of a++ is ${a}</br>`) 
a++;  
document.write(`Now the value of a is ${a}</br>`)
// Using Predecrement
a = --a
document.write(`The value of --a is ${a}</br>`)
document.write(`Now the value of a is ${a}</br>`)
// Using postdecrement
// Using post increment
document.write(`The value of a-- is ${a}</br>`) 
a--;  // sirf increment karo, assignment nahi
document.write(`Now the value of a is ${a}</br>`)


// QUESTION NO 2
// What will be the output in variables a, b & result after execution of the following script:
// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;
// Explain the output at each stage:
// --a;
// 1 (Answer is 1 because its predecrement so the results comes in first go )
// --a - --b;
// 1 - 0 
// 1 (Answer is 1 because --a value is 1 and after pre decrement in b it becomes 0 so the ao 1 - 0 = 1)
// --a - --b + ++b;
// 1  -  0  + 1
//  2 (Answer is 2 )
// --a - --b + ++b + b--;
// 1 - 0 + 1 + 1
// 3 (Answer)


// QUESTION NUMBER 3
// 3. Write a program that takes input a name from user & greet the user.
let userName = prompt ( "What's your name ? " )
alert ( `Hello! ${userName}, Welcome to our website.  `)


// QUESTION NO 4
// Write a program to take input a number from user & display it’s multiplication table on your browser. If user does not enter a new number, multiplication table of 5 should be displayed by default.
// Prompt the user to enter a number
let number = prompt("Enter a number for multiplication table:");
// If user doesn't enter any number (empty input), use 5 as default
if (number === "" || number === null) {
  number = 5;
} else {
  // Convert input into a number (string se number me change)
  number = Number(number);
}
// Display multiplication table in browser
document.write(`<h2>Multiplication Table of ${number}</h2>`);
// Loop from 1 to 10 to generate table
for (let i = 1; i <= 10; i++) {
  document.write(`${number} x ${i} = ${number * i} <br>`);
}


// QUESTION NO 5
// a) Take three subjects name from user and store them in 3 different variables.
// b) Total marks for each subject is 100, store it in another variable.
// c) Take obtained marks for first subject from user and stored it in different variable.
// d) Take obtained marks for remaining 2 subjects from user and store them in variables.
// e) Now calculate total marks and percentage and show the result in browser like this.(Hint: user table)
// (a) Take three subject names from user
let subject1 = prompt("Enter the name of first subject:");
let subject2 = prompt("Enter the name of second subject:");
let subject3 = prompt("Enter the name of third subject:");
// (b) Total marks for each subject = 100
let totalMarksEach = 100;
// (c) Take obtained marks for first subject
let obtainedMarks1 = Number(prompt("Enter obtained marks for " + subject1 + ":"));
// (d) Take obtained marks for remaining 2 subjects
let obtainedMarks2 = Number(prompt("Enter obtained marks for " + subject2 + ":"));
let obtainedMarks3 = Number(prompt("Enter obtained marks for " + subject3 + ":"));
// (e) Calculate total marks and percentage
let totalMarks = totalMarksEach * 3; // 100*3 = 300
let obtainedTotal = obtainedMarks1 + obtainedMarks2 + obtainedMarks3;
let percentage = (obtainedTotal / totalMarks) * 100;
// Show result in browser using a table
document.write("<h2>Result Summary</h2>");
document.write("<table border='1' cellspacing='0' cellpadding='8'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarksEach + "</td><td>" + obtainedMarks1 + "</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarksEach + "</td><td>" + obtainedMarks2 + "</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarksEach + "</td><td>" + obtainedMarks3 + "</td></tr>");
document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + obtainedTotal + "</th></tr>");
document.write("</table>");
document.write("<h3>Percentage: " + percentage.toFixed(2) + "%</h3>");
