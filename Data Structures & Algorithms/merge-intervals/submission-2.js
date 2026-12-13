class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        const sorted = intervals.sort((a, b) => {
            return a[0] - b[0]
        })

        const results = [sorted[0]];

        for (let i = 1; i < sorted.length; i++) {
            const prevInterval = results[results.length - 1];
            const nextInterval = sorted[i];

            if (prevInterval[1] >= nextInterval[0]) {
                results[results.length - 1][1] = Math.max(prevInterval[1], nextInterval[1]);
            } else {
                results.push(nextInterval)
            }
        }

        return results;
    }
}
