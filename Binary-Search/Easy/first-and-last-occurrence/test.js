const searchRange = require("./solution");
const benchmark = require("../../../performance");

const testCases = [
    { nums: [5, 7, 7, 8, 8, 10], target: 8, expected: [3, 4] },
    { nums: [5, 7, 7, 8, 8, 10], target: 6, expected: [-1, -1] },
    { nums: [2, 2, 2, 2, 2], target: 2, expected: [0, 4] },
    { nums: [], target: 5, expected: [-1, -1] },
    { nums: [9], target: 9, expected: [0, 0] },
    { nums: [9], target: 4, expected: [-1, -1] },
    { nums: [1, 1, 2, 3, 4, 4, 4, 5, 6], target: 4, expected: [4, 6] },
    { nums: [1, 2, 3, 4, 5], target: 1, expected: [0, 0] },
    { nums: [1, 2, 3, 4, 5], target: 5, expected: [4, 4] },
    { nums: null, target: 5, expected: [-1, -1] },
];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", searchRange, test.nums, test.target);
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