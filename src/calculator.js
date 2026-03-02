export function sum(a,b) {
returna+b;
}

export function subtract(a,b) {
returna-b;
}

export function isEven(number) {
returnnumber%2===0;
}

export function divide(a,b) {
if (b===0) {
thrownewError("Cannot divide by zero");
  }

returna/b;
}