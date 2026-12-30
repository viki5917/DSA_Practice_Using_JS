# Problem 006 - Floor and Ceil in a Sorted Array

- 🟢 **Difficulty:** Easy
- 📚 **Topic:** Binary Search
- ⏳ **Status:** Completed

## Problem

Given a sorted array of integers `nums` and an integer `target`, return `[floor, ceil]`, where `floor` is the largest element `<= target` and `ceil` is the smallest element `>= target`. Use `-1` for whichever bound does not exist.

## Examples

Input: nums = [3, 4, 7, 8, 8, 10], target = 5
Output: [4, 7]

Input: nums = [3, 4, 7, 8, 8, 10], target = 8
Output: [8, 8]

Input: nums = [3, 4, 7, 8, 8, 10], target = 2
Output: [-1, 3]

Input: nums = [3, 4, 7, 8, 8, 10], target = 15
Output: [10, -1]

## Conditions

1. Achieve `O(log n)` time complexity.
2. Do not mutate `nums`.
3. Return `[-1, -1]` for invalid/non-array `nums` or non-finite numeric `target`.

## My Approach

## Mistakes / Learnings
