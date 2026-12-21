# LPJSPR99

![Difficulty](https://img.shields.io/badge/Difficulty-Medium-yellow)

## Problem

Debug the code in the IDE to solve the problem.

The code is supposed to do the following:

- Take a character as input.
- If its between 1 - 7, prints the corresponding day of the week.
- Else print, **Invalid input**. Check the sample test case.
### Sample 1:
Input
Output
```
5
```
```
Friday
```

## Solution

**Language:** JavaScript  
**Runtime:** 0.12 s  
**Memory:** N/A  
**Submitted:** 2026-12-21T16:42:17.491Z  

```js
const choice = input.trim();
let day;
     
  switch(choice) {
    case '1':
      day = "Monday";
      console.log(day);
      break;
    case '2':
      day = "Tuesday";
      console.log(day);
      break;
    case '3':
      day = "Wednesday";
      console.log(day);
      break;
    case '4':
      day = "Thursday";
      console.log(day);
      break;
    case '5':
      day = "Friday";
      console.log(day);
      break;
    case '6':
      day = "Saturday";
      console.log(day);
      break;
    case '7':
      day = "Sunday";
      console.log(day);
      
      break;
    default:
      day = "Invalid input";  
      console.log(day);
      
  }


```

---

[View on CodeChef](https://www.codechef.com/problems/LPJSPR99)