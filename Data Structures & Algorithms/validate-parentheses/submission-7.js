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
            if (!(char in mapping)) {
                stack.push(char);
            } else if (stack.pop() !== mapping[char]) {
                return false;
            }
        }

        return stack.length === 0;
    }
}
