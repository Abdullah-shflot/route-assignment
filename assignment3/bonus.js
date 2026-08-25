// LeetCode Problem: Longest Common Prefix
// File Name: bonus.js

/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    // check if array is empty
    if (strs.length === 0) return "";

    // set the first word as the starting prefix
    let prefix = strs[0];

    // loop through the rest of the words in the array
    for (let i = 1; i < strs.length; i++) {
        // while the current word does not start with the prefix
        while (strs[i].indexOf(prefix) !== 0) {
            // remove the last letter from the prefix
            prefix = prefix.substring(0, prefix.length - 1);
            
            // if prefix is empty, there is no common prefix
            if (prefix === "") return "";
        }
    }

    // return the final common prefix
    return prefix;
};

// Test the code
console.log(longestCommonPrefix(["flower","flow","flight"])); // "fl"
console.log(longestCommonPrefix(["dog","racecar","car"])); // ""