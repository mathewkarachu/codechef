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