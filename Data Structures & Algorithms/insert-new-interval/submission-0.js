class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals, newInterval) {
        const results = [];

        for (let i = 0; i < intervals.length; i++) {
            const curr = intervals[i];

            if (curr[1] < newInterval[0]) {
                results.push(curr);
            } else if (curr[0] > newInterval[1]) {
                results.push(newInterval);
                return results.concat(intervals.slice(i));
            } else {
                newInterval[0] = Math.min(curr[0], newInterval[0]);
                newInterval[1] = Math.max(curr[1], newInterval[1]);
            }
        }

        results.push(newInterval);
        return results;
    }
}
