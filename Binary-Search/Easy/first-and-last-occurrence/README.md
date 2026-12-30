# Problem 002 - First and Last Occurrence of Target

- 🟢 **Difficulty:** Easy
- 📚 **Topic:** Binary Search
- ✅ **Status:** Completed

## Problem

Given a sorted array of integers `nums` (which may contain duplicates) and an integer `target`, return `[firstIndex, lastIndex]` representing the starting and ending position of `target`. If `target` does not exist in `nums`, return `[-1, -1]`.

## Examples

Input: nums = [5, 7, 7, 8, 8, 10], target = 8
Output: [3, 4]

Input: nums = [5, 7, 7, 8, 8, 10], target = 6
Output: [-1, -1]

Input: nums = [2, 2, 2, 2, 2], target = 2
Output: [0, 4]

Input: nums = [], target = 5
Output: [-1, -1]

## Conditions

1. Achieve `O(log n)` time complexity.
2. Do not mutate `nums`.
3. Handle invalid/non-array `nums` by returning `[-1, -1]`.

## My Approach

## Mistakes / Learnings

learned how to use a resuable function without breaking the O(log n) time complexity
