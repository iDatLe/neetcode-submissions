class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        const sorted = intervals.sort((a, b) => {
            return a[0] - b[0];
        });

        const result = [sorted[0]];

        for (let i = 1; i < sorted.length; i++) {
            const firstInterval = result[result.length - 1];
            const secondInterval = sorted[i];

            if (firstInterval[1] >= secondInterval[0]) {
                firstInterval[1] = Math.max(firstInterval[1], secondInterval[1]);
            } else {
                result.push(secondInterval);
            }
        }

        return result;
    }
}
