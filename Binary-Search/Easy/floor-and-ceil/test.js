const floorAndCeil = require("./solution");
const benchmark = require("../../../performance");

const testCases = [
    { nums: [3, 4, 7, 8, 8, 10], target: 5, expected: [4, 7] },
    { nums: [3, 4, 7, 8, 8, 10], target: 8, expected: [8, 8] },
    { nums: [3, 4, 7, 8, 8, 10], target: 2, expected: [-1, 3] },
    { nums: [3, 4, 7, 8, 8, 10], target: 15, expected: [10, -1] },
    { nums: [], target: 5, expected: [-1, -1] },
    { nums: null, target: 5, expected: [-1, -1] },
];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", floorAndCeil, test.nums, test.target);
    const passed =
        Array.isArray(result) &&
        result.length === 2 &&
        result[0] === test.expected[0] &&
        result[1] === test.expected[1];


    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.nums, "| target:", test.target);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);
    console.log(passed ? "PASS" : "FAIL");
    console.log("----------------------");
});