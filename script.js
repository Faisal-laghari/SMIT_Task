/*1. Check if a Number is Positive, Negative, 
            or Zero  Write a program that takes a number as
            input and displays whether it's positive, negative, or zero.*/

let number = prompt("Enter a number:");

if (number >= 1) {
  alert("The number is positive.");
} else if (number < 0) {
  alert("The number is negative.");
} else {
  alert("The number is zero.");
}

/*2. Determine the Larger of Two Numbers  Create a program 
        that accepts two numbers and prints which one is larger, or if they are equal.*/

let num1 = prompt("Enter the first number:");
let num2 = prompt("Enter the second number:");
if (num1 > num2) {
  alert("num1 is larger than num2 ");
} else if (num2 > num1) {
  alert("num2 is larger than num1");
} else {
  alert("both numbers are equal.");
}

/*3. Even or Odd
        Write a program that checks if a number entered by the user is even or odd.*/

let number = prompt("Enter a number:");
if (number % 2 === 0) {
  alert("The number is even.");
} else {
  alert("The number is odd.");
}

/*4. Age Group Identifier
                Write a program that categorizes the user into an age group based on their input:
                Less than 13: "Child"
                13-19: "Teenager"
                20-59: "Adult"
                60 or more: "Senior Citizen"*/

let age = prompt("Enter your age:");
if (age < 13) {
  alert("You are a Child.");
} else if (age >= 13 && age <= 19) {
  alert("You are a Teenager.");
} else if (age >= 20 && age <= 59) {
  alert("You are an Adult.");
} else if (age >= 60) {
  alert("You are a Senior Citizen.");
} else {
  alert("Invalid age entered.");
}

/* 5. Employee Bonus Calculator
Problem Description
Write a program to calculate an employee’s bonus based on their salary:
If the salary is less than 50,000, the bonus is 20% of the salary.
If the salary is between 50,000 and 100,000, the bonus is 10%.
If the salary is greater than 100,000, there is no bonus.
Sample Output:
Input: 40000
Ouput: Your bonus is: $8000.00
Input: 75000
Ouput: Your bonus is: $7500.00
Input: 120000
Output: Your bonus is: $0.00*/

let salary = prompt("Enter your salary:");
let bonus = 0;

if (salary < 50000) {
  bonus = salary * 0.2;
} else if (salary >= 50000 && salary <= 100000) {
  bonus = salary * 0.1;
} else if (salary > 100000) {
  bonus = 0;
}
alert("Your bonus is: $" + bonus.toFixed(2));

/* 6. Nested Condition for Discount
            Problem Description
            Write a program that calculates a discount based on::
            1: Custom type:
            - Member: Additional discounts based on purchase amount:
            Below 100: 5% discount.
            Between 100 and 500: 10% discount.
            Above 500: 20% discount.
            - Non-member: Discounts based on purchase amount:
            Below 500: 2% discount.
            Above 500: 5% discount.*/

let customerType = prompt("Enter customer type (Member/Non-member):");
if (customerType.toLowerCase() === "member") {
  let purchaseAmount = prompt("Enter purchase amount:");
  if (purchaseAmount < 100) {
    alert("You get a 5% discount.");
  } else if (purchaseAmount >= 100 && purchaseAmount <= 500) {
    alert("You get a 10% discount.");
  } else if (purchaseAmount > 500) {
    alert("You get a 20% discount.");
  }
} else if (customerType.toLowerCase() === "non-member") {
  let purchaseAmount = prompt("Enter purchase amount:");
  if (purchaseAmount < 500) {
    alert("You get a 2% discount.");
  } else if (purchaseAmount >= 500) {
    alert("You get a 5% discount.");
  }
}

/*7: Display the discount amount and the final price.
            Sample Ouput:
            Input:
            Customer Type: member
            Purchase Amount: 200
            Ouput:
            Discount: $20.00
            Final Price: $180.00*/

let customerType = prompt("Enter customer type (Member/Non-member):");
let purchaseAmount = parseFloat(prompt("Enter purchase amount:"));
if (customerType.toLowerCase() === "member") {
  let discount = 0;
  if (purchaseAmount < 100) {
    discount = purchaseAmount * 0.05;
  } else if (purchaseAmount >= 100 && purchaseAmount <= 500) {
    discount = purchaseAmount * 0.1;
  } else if (purchaseAmount > 500) {
    discount = purchaseAmount * 0.2;
  }
}

/*8. Rock, Paper, Scissors Game:
Problem Description:
Create a Rock, Paper, Scissors game where:
1) The user inputs their choice (rock, paper, or scissors).
2) The computer randomly generates its choice.
3) Determine the winner based on the rules:
Rock beats Scissors.
Scissors beats Paper.
Paper beats Rock.
Solution:
Steps to Solve:
1. Get the user’s choice via prompt.
2. Generate the computer’s choice randomly using Math.random().
3. Compare the choices using conditional statements.
4. Display the result.
Sample Output:
Input: rock
Computer: scissors
Ouput:
You chose: rock
Computer chose: scissors
Result: You win!
Note: Do All Problem though Ternary Operator*/

let userChoice = prompt(
  "Enter your choice (rock, paper, or scissors):",
).toLowerCase();
let choices = ["rock", "paper", "scissors"];
let computerChoice = choices[Math.floor(Math.random() * choices.length)];

let result =
  userChoice === computerChoice
    ? "It's a tie!"
    : userChoice === "rock" && computerChoice === "scissors"
      ? alert("You win!")
      : alert("Computer wins!");
userChoice === "paper" && computerChoice === "rock"
  ? alert("You win!")
  : alert("Computer wins!");
userChoice === "scissors" && computerChoice === "paper"
  ? alert("You win!")
  : alert("Computer wins!");

/*9 Traffic Signal Action (Nested Ternary)
        Write a program to suggest an action based on a traffic light color:
        "Red": "Stop"
        "Yellow": "Get ready"
        "Green": "Go"
        Anything else: "Invalid signal"*/

let trafficLight = prompt(
  "Enter the traffic light color (Red, Yellow, Green):",
).toLowerCase();
let action =
  trafficLight === "red"
    ? alert("Stop")
    : trafficLight === "yellow"
      ? alert("Get ready")
      : trafficLight === "green"
        ? alert("Go")
        : alert("Invalid signal");

/*10. Find the largest three number. 
Determine the largest of three numbers using a nested ternary operator.*/

let num1 = parseFloat(prompt("Enter the first number:"));
let num2 = parseFloat(prompt("Enter the second number:"));
let num3 = parseFloat(prompt("Enter the third number:"));

let largest =
  num1 >= num2 && num1 >= num3
    ? num1
    : num2 >= num1 && num2 >= num3
      ? num2
      : num3;
alert("The largest number is: " + largest);

/*11. Check Leap Year
Determine if a year is a leap year:
Divisible by 4 and not divisible by 100, or divisible by 400.
*/

let year = parseInt(prompt("Enter a year:"));
let isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
alert(isLeapYear ? year + " is a leap year." : year + " is not a leap year.");

/*12. Validate user Input
Check if a user's input is a valid number:
If the input is not a number, return "Invalid input".
If the input is positive, return "Positive number".
If the input is zero, return "Zero".
If the input is negative, return "Negative number".
*/
let userInput = prompt("Enter a number:");
let validationResult = isNaN(userInput)
  ? alert("Invalid input")
  : userInput > 0
    ? alert("Positive number")
    : userInput == 0
      ? alert("Zero")
      : alert("Negative number");

/*13. Password Validation
Validate a password:
If the password is less than 6 characters: "Weak password".
If it is between 6 and 10 characters: "Moderate password".
If it is more than 10 characters: "Strong password".*/

let password = prompt("Enter a password:");
if (password.length < 6) {
  alert("Weak password");
} else if (password.length >= 6 && password.length <= 10) {
  alert("Moderate password");
} else if (password.length > 10) {
  alert("Strong password");
} else {
  alert("Invalid password");
}

/*14. Determine a Number Type.
Determine the type of a number:
If divisible by 2 and 3: "Divisible by both".
If divisible by only 2: "Divisible by 2".
If divisible by only 3: "Divisible by 3".*/

let number = parseInt(prompt("Enter a number:"));

let numberType =
  number % 2 === 0 && number % 3 === 0
    ? alert("Divisible by both")
    : number % 2 === 0
      ? alert("Divisible by 2")
      : number % 3 === 0
        ? alert("Divisible by 3")
        : alert("Not divisible by 2 or 3");

/*15. Student Performance Evaluation.
Evaluate a student's performance based on attendance and marks:
If attendance < 75%: "Poor attendance".
If marks < 40: "Fail".
If both conditions are met: "Fail due to both".
Otherwise: "Pass".*/

let attendance = parseFloat(prompt("Enter attendance percentage:"));
let marks = parseFloat(prompt("Enter marks:"));
if (attendance < 75 && marks < 40) {
  alert("Fail due to both");
}
if (attendance < 75) {
  alert("Poor attendance");
} else if (marks < 40) {
  alert("Fail");
} else {
  alert("Pass");
}
