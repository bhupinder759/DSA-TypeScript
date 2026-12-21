/* 
Implement pow(x, n), which calculates x raised to the power n (i.e., xn).

 

Example 1:

Input: x = 2.00000, n = 10
Output: 1024.00000
Example 2:

Input: x = 2.10000, n = 3
Output: 9.26100
Example 3:

Input: x = 2.00000, n = -2
Output: 0.25000
Explanation: 2-2 = 1/22 = 1/4 = 0.25

*/
function myPow(x: number, n: number): number {
    let base = x;
    let power = Math.abs(n);
    let result = 1;

    while (power > 0) {
        // If power is odd, multiply result by base
        if (power % 2 === 1) {
            result *= base;
        }

        // Square the base
        base *= base;

        // Divide power by 2
        power = Math.floor(power / 2);
    }

    return n < 0 ? 1 / result : result;
};