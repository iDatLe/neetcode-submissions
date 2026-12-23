class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const hash = {};

        for (const num of nums) {
            hash[num] ??= 0;
            hash[num] += 1;

            if (hash[num] > 1) return true;
        }
        return false;
    }
}
