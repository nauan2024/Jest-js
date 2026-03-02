export function Sum(a,b) {
return a+b;
}

export function Subtract(numOne, numTwo) {
  return numOne - numTwo;
}


export function isEven(number) {
return number % 2===0;
}

export function Divide(a,b) {
if (b===0) {
throw new Error("Cannot divide by zero");
  }
return a/b;
}