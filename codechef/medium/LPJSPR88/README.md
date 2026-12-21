# LPJSPR88

![Difficulty](https://img.shields.io/badge/Difficulty-Medium-yellow)

## Problem

Write a program that takes an operator (+, -, *, /) as input.

Use a 'switch' statement to return the name of corresponding arithmetic operation among **Addition**, **Subtraction**, **Multiply** and **Divide**.

Check the sample input / output below for clarity.

### Sample 1:
Input
Output
```
-
```
```
Subtraction
```
### Sample 2:
Input
Output
```
/
```
```
Divide
```

## Solution

**Language:** JavaScript  
**Runtime:** 0.13 s  
**Memory:** N/A  
**Submitted:** 2026-12-21T16:30:47.215Z  

```js
const inputChar = input.trim();

// Write your Code here
switch (inputChar) {
    case '+':
       console.log("Addition");
        break;
    case "-":
        console.log("Subtraction");
        break;
    case "*":
        console.log("Multiply");
        break;
    case "/":
        console.log("Divide");
        break;
    
    default:
        console.log("not an operator");
}
```

---

[View on CodeChef](https://www.codechef.com/problems/LPJSPR88)