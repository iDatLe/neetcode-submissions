class Solution {
    /**
     * @param {number[]} nums
     * @param {number} lower
     * @param {number} upper
     * @return {number[][]}
     */
    findMissingRanges(nums, lower, upper) {
        const result = [];

        let nextMissing = lower;

        for (const num of nums) {
            if (num > nextMissing) {
                result.push([nextMissing, num - 1])
            }
            nextMissing = num + 1;
        }

        if (nextMissing <= upper) {
            result.push([nextMissing, upper])
        }

        return result;
    }
}
