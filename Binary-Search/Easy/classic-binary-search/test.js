const binarySearch = require("./solution");
const benchmark = require("../../../performance");

const testCases = [
    { nums: [-1, 0, 3, 5, 9, 12], target: 9, expected: 4 },
    { nums: [-1, 0, 3, 5, 9, 12], target: 2, expected: -1 },
    { nums: [7], target: 7, expected: 0 },
    { nums: [7], target: 3, expected: -1 },
    { nums: [], target: 5, expected: -1 },
    { nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], target: 1, expected: 0 },
    { nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], target: 10, expected: 9 },
    { nums: null, target: 5, expected: -1 },
];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", binarySearch, test.nums, test.target);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.nums, "| target:", test.target);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);
    console.log(result === test.expected ? "PASS" : "FAIL");
    console.log("----------------------");
});