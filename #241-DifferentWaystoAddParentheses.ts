/* 
Given a string expression of numbers and operators, return all possible results from computing all the different possible ways to group numbers and operators. You may return the answer in any order.

The test cases are generated such that the output values fit in a 32-bit integer and the number of different results does not exceed 104.

 

Example 1:

Input: expression = "2-1-1"
Output: [0,2]
Explanation:
((2-1)-1) = 0 
(2-(1-1)) = 2
Example 2:

Input: expression = "2*3-4*5"
Output: [-34,-14,-10,-10,10]
Explanation:
(2*(3-(4*5))) = -34 
((2*3)-(4*5)) = -14 
((2*(3-4))*5) = -10 
(2*((3-4)*5)) = -10 
(((2*3)-4)*5) = 10
*/
function diffWaysToCompute(expression: string): number[] {
    const memo = new Map<string, number[]>();

    function solve(exp: string): number[] {
        // If already calculated, return cached result
        if (memo.has(exp)) {
            return memo.get(exp)!;
        }

        const result: number[] = [];

        // Try every operator as a splitting point
        for (let i = 0; i < exp.length; i++) {
            const operator = exp[i];

            if (
                operator === '+' ||
                operator === '-' ||
                operator === '*'
            ) {
                const left = solve(exp.slice(0, i));
                const right = solve(exp.slice(i + 1));

                // Combine all possible left and right results
                for (const a of left) {
                    for (const b of right) {
                        if (operator === '+') {
                            result.push(a + b);
                        } else if (operator === '-') {
                            result.push(a - b);
                        } else {
                            result.push(a * b);
                        }
                    }
                }
            }
        }

        // Base case: expression contains only a number
        if (result.length === 0) {
            result.push(Number(exp));
        }

        // Save result in memo
        memo.set(exp, result);

        return result;
    }

    return solve(expression);
}
