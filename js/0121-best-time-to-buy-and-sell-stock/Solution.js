/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
   let maxProfit =0;
    let minValue = prices[0]
   for(let i=1;i<prices.length;i++)
   {
        maxProfit=Math.max(maxProfit,prices[i]-minValue);
        minValue = Math.min(minValue,prices[i])
   }
    return maxProfit;
};