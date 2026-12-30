const searchInsert = require("./solution");
const benchmark = require("../../../performance");

const testCases = [
    { nums: [1, 3, 5, 6], target: 5, expected: 2 },
    { nums: [1, 3, 5, 6], target: 2, expected: 1 },
    { nums: [1, 3, 5, 6], target: 7, expected: 4 },
    { nums: [1, 3, 5, 6], target: 0, expected: 0 },
    { nums: [], target: 5, expected: -1 },
    { nums: [10], target: 10, expected: 0 },
    { nums: [10], target: 5, expected: 0 },
    { nums: [10], target: 15, expected: 1 },
    { nums: [1, 2, 4, 7, 9], target: 6, expected: 3 },
    { nums: [1, 3, 4, 7, 9], target: 6, expected: 3 },
    { nums: null, target: 5, expected: -1 },
];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", searchInsert, test.nums, test.target);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.nums, "| target:", test.target);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);
    console.log(result === test.expected ? "PASS" : "FAIL");
    console.log("----------------------");
});