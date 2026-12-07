class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        minValue = prices[0]
        maxProfit = 0

        for p in range (1, len(prices)):
            maxProfit = max(maxProfit,prices[p]-minValue );
            minValue = min(minValue, prices[p])
            
        return maxProfit
        