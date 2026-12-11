/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[]} nums3
 * @return {number[]}
 */
var twoOutOfThree = function(nums1, nums2, nums3) {

     let result = [];

    let all = [nums1, nums2, nums3];

    for (let num of nums1) {
        let count = 0;

        for (let arr of all) {
            if (arr.includes(num)) {
             count++;
         }
        }

        if (count >= 2 && !result.includes(num)) {
            result.push(num);
     }
    }

    for (let num of nums2) {
        let count = 0;

        for (let arr of all) {
            if (arr.includes(num)) {
                count++;
         }
        }

        if (count >= 2 && !result.includes(num)) {
            result.push(num);
     }
    }

    for (let num of nums3) {
        let count = 0;

        for (let arr of all) {
            if (arr.includes(num)) {
                count++;
            }
        }

        if (count >= 2 && !result.includes(num)) {
            result.push(num);
      }
    }

    return result;
    
};