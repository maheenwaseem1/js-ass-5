// Q1: Addition
var num1 = 3;
var num2 = 5;
var sum = num1 + num2;
document.write("<h2>Question 1</h2>");
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br><br>");
// Q2: Arithmetic Operations
var number1 = 10;
var number2 = 5;
document.write("<h2>Question 2</h2>");
document.write("Subtraction of " + number1 + " and " + number2 + " is " + (number1 - number2) + "<br>");
document.write("Multiplication of " + number1 + " and " + number2 + " is " + (number1 * number2) + "<br>");
document.write("Division of " + number1 + " and " + number2 + " is " + (number1 / number2) + "<br>");
document.write("Modulus of " + number1 + " and " + number2 + " is " + (number1 % number2) + "<br><br>");
// Q3: Variable Operations
var value;
document.write("<h2>Question 3</h2>");
document.write("Value after variable declaration is: " + value + "<br>");
value = 5;
document.write("Initial value: " + value + "<br>");
value++;
document.write("Value after increment is: " + value + "<br>");
value = value + 7;
document.write("Value after addition is: " + value + "<br>");
value--;
document.write("Value after decrement is: " + value + "<br>");
var remainder = value % 3;
document.write("The remainder is: " + remainder + "<br><br>");
// Q4: Movie Ticket Cost
var ticketPrice = 600;
var totalCost = ticketPrice * 5;
document.write("<h2>Question 4</h2>");
document.write("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR");
// Q5: Multiplication Table
var table = 4;
document.write("<h2>Question 5</h2>");
document.write(table + " x 1 = " + (table * 1) + "<br>");
document.write(table + " x 2 = " + (table * 2) + "<br>");
document.write(table + " x 3 = " + (table * 3) + "<br>");
document.write(table + " x 4 = " + (table * 4) + "<br>");
document.write(table + " x 5 = " + (table * 5) + "<br>");
document.write(table + " x 6 = " + (table * 6) + "<br>");
document.write(table + " x 7 = " + (table * 7) + "<br>");
document.write(table + " x 8 = " + (table * 8) + "<br>");
document.write(table + " x 9 = " + (table * 9) + "<br>");
document.write(table + " x 10 = " + (table * 10) + "<br><br>");
// Q6: Temperature Converter
var celsius = 25;
var fahrenheit = (celsius * 9 / 5) + 32;
document.write("<h2>Question 6</h2>");
document.write(celsius + "°C is " + fahrenheit + "°F<br>");
fahrenheit = 70;
celsius = (fahrenheit - 32) * 5 / 9;
document.write(fahrenheit + "°F is " + celsius + "°C<br><br>");
// Q7: Shopping Cart
var item1Price = 650;
var item2Price = 100;
var item1Quantity = 3;
var item2Quantity = 7;
var shippingCharges = 100;
var total = (item1Price * item1Quantity) + (item2Price * item2Quantity) + shippingCharges;
document.write("<h2>Question 7</h2>");
document.write("Price of item 1 is " + item1Price + "<br>");
document.write("Quantity of item 1 is " + item1Quantity + "<br>");
document.write("Price of item 2 is " + item2Price + "<br>");
document.write("Quantity of item 2 is " + item2Quantity + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + total + "<br><br>");
// Q8: Percentage Calculator
var totalMarks = 980;
var marksObtained = 804;
var percentage = (marksObtained / totalMarks) * 100;
document.write("<h2>Question 8</h2>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br><br>");
// Q9: Currency in PKR
var usDollar = 10;
var saudiRiyal = 25;
var totalPKR = (usDollar * 104.80) + (saudiRiyal * 28);
document.write("<h2>Question 9</h2>");
document.write("Total Currency in PKR: " + totalPKR + "<br><br>");
// Q10: Arithmetic Expression
var number = 5;
var result = ((number + 5) * 10) / 2;
document.write("<h2>Question 10</h2>");
document.write("Result: " + result + "<br><br>");
// Q11: Age Calculator
var currentYear = 2026;
var birthYear = 2007;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;
document.write("<h2>Question 11</h2>");
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("Your Age is: " + age2 + " or " + age1 + "<br><br>");
// Q12: Circle Calculator
var radius = 20;
var circumference = 2 * 3.142 * radius;
var area = 3.142 * radius * radius;
document.write("<h2>Question 12</h2>");
document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is " + circumference + "<br>");
document.write("The area is " + area + "<br><br>");
// Q13: Lifetime Supply Calculator
var favoriteSnack = "Chocolate Chip";
var currentAge = 19;
var maxAge = 65;
var snacksPerDay = 3;
var totalSnacks = (maxAge - currentAge) * 365 * snacksPerDay;
document.write("<h2>Question 13</h2>");
document.write("Favourite Snack: " + favoriteSnack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of Snacks per Day: " + snacksPerDay + "<br>");
document.write("You will need " + totalSnacks + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge + ".");