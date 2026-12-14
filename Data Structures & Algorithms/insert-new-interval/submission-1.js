class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals, newInterval) {
        const results = [];

        for (let i = 0; i < intervals.length; i++) {
            // keep track of current interval
            const curr = intervals[i];

            if (curr[1] < newInterval[0]) {
                // if no overlap then push curr
                results.push(curr);
            } else if (curr[0] > newInterval[1]) {
                // if no overlap AT ALL
                // curr: [3, 4]  new: [1, 2]

                results.push(newInterval);

                // When inserting newInterval, insert the remaining of newIntervals
                return results.concat(intervals.slice(i));
            } else {
                // no pushing here because new might continue to grow and absorb more intervals
                newInterval[0] = Math.min(curr[0], newInterval[0]);
                newInterval[1] = Math.max(curr[1], newInterval[1]);
            }
        }

        results.push(newInterval);
        return results;
    }
}
