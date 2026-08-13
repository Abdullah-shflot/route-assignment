/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    // loop through each number in the array
    for (let num of arr) {
        // if the current number is less than or equal to k
        // we must increase k by 1
        if (num <= k) {
            k++;
        } else {
            // if the number is greater than k, we found our answer so we stop
            break;
        }
    }
    
    // return the final missing number
    return k;
};

// Test the code in your terminal (optional)
console.log(findKthPositive([2, 3, 4, 7, 11], 5)); // Output: 9
console.log(findKthPositive([1, 2, 3, 4], 2));     // Output: 6