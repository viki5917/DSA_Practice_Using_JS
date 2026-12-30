const countOccurrences = require("./solution");
const benchmark = require("../../../performance");

const testCases = [
    { nums: [1, 2, 2, 2, 3, 4], target: 2, expected: 3 },
    { nums: [1, 2, 2, 2, 3, 4], target: 5, expected: 0 },
    { nums: [], target: 2, expected: 0 },
    { nums: [7, 7, 7, 7], target: 7, expected: 4 },
    { nums: [1, 3, 5, 7], target: 1, expected: 1 },
    { nums: null, target: 2, expected: 0 },
];



testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", countOccurrences, test.nums, test.target);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.nums, "| target:", test.target);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);
    console.log(result === test.expected ? "PASS" : "FAIL");
    console.log("----------------------");
});