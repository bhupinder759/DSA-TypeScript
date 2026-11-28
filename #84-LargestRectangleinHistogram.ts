/* 
Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, 
return the area of the largest rectangle in the histogram.


Example 1:


Input: heights = [2,1,5,6,2,3]
Output: 10
Explanation: The above is a histogram where width of each bar is 1.
The largest rectangle is shown in the red area, which has an area = 10 units.
Example 2:


Input: heights = [2,4]
Output: 4
 

Constraints:

1 <= heights.length <= 105
0 <= heights[i] <= 104
*/

function largestRectangleArea(heights: number[]): number {
    const stack: number[] = [];
    let maxArea = 0;

    for (let i = 0; i <= heights.length; i++) {

        const currHeight = i === heights.length ? 0 : heights[i];

        while (
            stack.length > 0 &&
            currHeight < heights[stack[stack.length - 1]]
        ) {
            // Pop index
            const poppedIndex = stack.pop()!;

            // Height of popped bar
            const height = heights[poppedIndex];

            // Find left boundary
            const leftBoundary =
                stack.length === 0
                    ? -1
                    : stack[stack.length - 1];

            // Calculate width
            const width = i - leftBoundary - 1;

            // Calculate area
            const area = height * width;

            // Update maximum area
            maxArea = Math.max(maxArea, area);
        }

        // Push current index
        if (i < heights.length) {
            stack.push(i);
        }
    }

    return maxArea;
}
