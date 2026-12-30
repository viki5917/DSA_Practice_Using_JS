function boundIndex(nums, target, firstIndex) {
    let start = 0;
    let end = nums.length - 1;
    let boundIndex = - 1;

    while (start <= end) {
        let mid = start + Math.floor((end - start) / 2);
        if (nums[mid] === target) {
            boundIndex = mid;
            if (firstIndex) {
                end = mid - 1
            } else {
                start = mid + 1
            }

        }
        if (nums[mid] < target) {
            start = mid + 1
        } else if (nums[mid] > target) {
            end = mid - 1
        }
    }
    return boundIndex;
}
function countOccurrences(nums, target) {
    if (!Array.isArray(nums) || nums.length === 0 || typeof target !== 'number') {
        return 0
    }

    let firstIndex = boundIndex(nums, target, true);
    if (firstIndex === -1) {
        return 0
    }
    let lastIndex = boundIndex(nums, target, false);
    let count = (lastIndex - firstIndex) + 1;

    return count;
}

module.exports = countOccurrences;