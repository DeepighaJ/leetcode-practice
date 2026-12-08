class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        result = [1]*len(nums)
        suffix =1
        prefix=1

        for i in range(0,len(nums)):
            result[i]=prefix
            prefix*=nums[i]

        for i in range(len(nums)-1,-1,-1):  #range(start, stop, step)
            result[i]*=suffix
            suffix*=nums[i]
        
        return result;
        
        