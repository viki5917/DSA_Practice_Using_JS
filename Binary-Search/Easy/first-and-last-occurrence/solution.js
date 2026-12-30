function findBound(nums, target, findFirst) {
    let start = 0;
    let end = nums.length - 1;
    let boundary = -1;

    while (start <= end) {
        let mid = start + Math.floor((end - start) / 2);

        if (nums[mid] === target) {
            boundary = mid

            if (findFirst) {
                end = mid - 1
            } else {
                start = mid + 1
            }
        } else if (nums[mid] < target) {
            start = mid + 1
        } else {
            end = mid - 1
        }
    }

    return boundary
}

function searchRange(nums, target) {
    if (!Array.isArray(nums) || nums.length === 0) {
        return [-1, -1];
    }

    let findFirst = findBound(nums, target, true);
    if (findFirst === -1) {
        return [-1, -1]
    }
    let findLast = findBound(nums, target, false)
    return [findFirst, findLast]

}

module.exports = searchRange;