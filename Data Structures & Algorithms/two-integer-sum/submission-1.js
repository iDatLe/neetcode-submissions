class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const hash = {};

        for (let i = 0; i < nums.length; i++) {
            const remaining = target - nums[i];

            if (remaining in hash) {
                return [hash[remaining], i];
            }

            hash[nums[i]] = i;
        }
    }
}
