function mySqrt(x) {
    if (typeof x !== 'number' || x < 0) {

        return -1;
    }
    if (x < 2) return x;

    let start = 1;
    let end = Math.floor(x / 2);
    let ans = 1;

    while (start <= end) {

        let mid = Math.floor(start + (end - start) / 2);
        let square = mid * mid;
        if (square === x) {
            return mid;
        }

        if (square < x) {
            ans = mid;
            start = mid + 1
        } else {
            end = mid - 1
        }
    }

    return ans;
}

module.exports = mySqrt;