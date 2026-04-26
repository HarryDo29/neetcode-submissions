class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const hash = new Set()
        var i
        for (i = 0; i < nums.length ; i++){
            if (!hash.has(nums[i])){
                hash.add(nums[i])
            }else{
                return true
            }
        }
        return false
    }
}
