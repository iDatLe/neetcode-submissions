class Solution {
    /**
     * @param {number[]} nums
     * @param {number} lower
     * @param {number} upper
     * @return {number[][]}
     */
    findMissingRanges(nums, lower, upper) {
        const results = [];
        
        if (nums.length === 0) {
            results.push([lower, upper])
            return results;
        }

        let expected = lower;

        for (const num of nums) {
            if (num > expected) {
                results.push([expected, num - 1])
            }
            expected = num + 1;
        }

        if (expected <= upper) {
            results.push([expected, upper])
        }

        return results;
    }
}
