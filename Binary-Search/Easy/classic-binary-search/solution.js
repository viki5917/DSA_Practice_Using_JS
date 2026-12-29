function binarySearch(nums, target) {
    if (!Array.isArray(nums) || nums.length === 0) {
        return -1;
    }

    let start = 0;
    let end = nums.length - 1;

    while (start <= end) {
        const mid = start + Math.floor((end - start) / 2);

        if (nums[mid] === target) {
            return mid;
        }
        if (nums[mid] < target) {
            start = mid + 1;
        } else {
            end = mid - 1;
        }
    }

    return -1;
}

module.exports = binarySearch;