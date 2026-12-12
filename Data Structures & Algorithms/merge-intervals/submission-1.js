class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        const sorted = intervals.sort((a, b) => {
            return a[0] - b[0]
        })

        const result = [sorted[0]];

        for (let i = 1; i < sorted.length; i++) {
            const prevInterval = result[result.length - 1];
            const nextInterval = sorted[i];

            if (prevInterval[1] >= nextInterval[0]) {
                prevInterval[1] = Math.max(prevInterval[1], nextInterval[1]);
            } else {
                result.push(nextInterval)
            }
        }

        return result;
    }
}
