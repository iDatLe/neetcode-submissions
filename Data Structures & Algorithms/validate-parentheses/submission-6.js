class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];
        const mapping = {
            "]": "[",
            "}": "{",
            ")": "(",
        };

        for (const char of s) {
            // If not then probably an opener
            if (!(char in mapping)) {
                stack.push(char);

                // else, pop last item then compare to the mapping
            } else if (stack.pop() !== mapping[char]) {
                return false;
            }
        }

        return stack.length === 0;
    }
}
