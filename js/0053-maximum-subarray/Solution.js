/** Kadane's Algorithm
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
    let maxSum = nums[0];
    let sum=nums[0];
    
    for(let i=1;i<nums.length;i++)
    {      
        if(sum < 0)
        {
            sum = nums[i] //sum reset to current number to start new subarray
        }
        else
        {
            sum += nums[i]; //extend existing subarray         
        }
         maxSum = Math.max(maxSum, sum)
    }
    
    return maxSum;
};