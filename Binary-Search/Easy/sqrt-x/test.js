const mySqrt = require("./solution");
const benchmark = require("../../../performance");

const testCases = [
    { x: 4, expected: 2 },
    { x: 8, expected: 2 },
    { x: 0, expected: 0 },
    { x: 1, expected: 1 },
    { x: 15, expected: 3 },
    { x: 16, expected: 4 },
    { x: -1, expected: -1 },
    { x: null, expected: -1 },
];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", mySqrt, test.x);
    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.x);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);
    console.log(result === test.expected ? "PASS" : "FAIL");
    console.log("----------------------");
}); 