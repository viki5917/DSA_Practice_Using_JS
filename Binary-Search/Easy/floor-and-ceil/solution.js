function lowerBound(nums, target) {
    let start = 0;
    let end = nums.length - 1;
    while (start <= end) {
        let mid = start + Math.floor((end - start) / 2);
        if (nums[mid] === target) {
            return mid

        }

        if (nums[mid] < target) {
            start = mid + 1
        } else {
            end = mid - 1
        }

    }

    return start
}

function floorAndCeil(nums, target) {
    if (!Array.isArray(nums) || nums.length === 0 || typeof target !== 'number') {
        return [-1, -1];
    }

    let indx = lowerBound(nums, target);
    let ciel = indx < nums.length ? nums[indx] : -1;

    let floor = -1;
    if (indx < nums.length && nums[indx] === target) {
        floor = nums[indx]
    } else if (indx > 0) {
        floor = nums[indx - 1]
    }

    return [floor, ciel]
}

module.exports = floorAndCeil;