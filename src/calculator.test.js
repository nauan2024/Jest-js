import { Sum } from "./calculator.js"
import { Subtract } from "./calculator.js"
import { Divide } from "./calculator.js"
import { isEven } from "./calculator.js"

describe("Estou testando apenas as funções do calculator.js", () => {
    test("Sum: deve somar corretamente", () => {
    expect(Sum(2, 3)).toBe(5)
})

test("Subtract:deve subtrair corretamente.", () => {
    expect(Subtract(2,3)).toBe(-1)
})

test("isEven: Deve retornar true para numeros pares", () => {
    expect(isEven(2)).toBe(true)
})

test("Divide: deve identificar erro ao dividir por zero", () => {
    expect(() => Divide(10,0)).toThrow("Cannot divide by zero")
})
})






// import {sum,subtract,isEven,divide } from "../src/calculator.js";

// test("sum: deve somar corretamente", () => {
// expect(sum(2,3)).toBe(5);
// });

// test("subtract: deve subtrair corretamente", () => {
// expect(subtract(10,4)).toBe(6);
// });

// test("isEven: deve retornar true para número par", () => {
// expect(isEven(8)).toBe(true);
// });

// test("isEven: deve retornar false para número ímpar", () => {
// expect(isEven(5)).toBe(false);
// });

// test("divide: deve lançar erro ao dividir por zero", () => {
// expect(() =>divide(10,0)).toThrow("Cannot divide by zero");
// });