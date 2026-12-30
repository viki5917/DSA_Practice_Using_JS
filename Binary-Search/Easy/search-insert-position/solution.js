function findIndex(nums, target) {
    let start = 0;
    let end = nums.length - 1;

    while (start <= end) {
        let mid = start + Math.floor((end - start) / 2);
        if (nums[mid] === target) {
            return mid
        }

        if (nums[mid] < target) {
            start = mid + 1;

        } else {

            end = mid - 1;

        }
    }
    return start
}

function searchInsert(nums, target) {
    if (!Array.isArray(nums) || nums.length === 0 || typeof target !== 'number') {
        return -1
    }
    let foundedIndex = findIndex(nums, target)

    return foundedIndex
}

module.exports = searchInsert;