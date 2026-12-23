class Solution {
    /**
     * @param {number[]} nums
     * @param {number} lower
     * @param {number} upper
     * @return {number[][]}
     */
    findMissingRanges(nums, lower, upper) {
        const results = [];
        
        let nextMissing = lower;
        for (const num of nums) {
            if (num > nextMissing) {
                results.push([nextMissing, num - 1]);
            }
            nextMissing = num + 1;
        }
        if (nextMissing <= upper) {
            results.push([nextMissing, upper]);
        }

        return results;
    }
}
