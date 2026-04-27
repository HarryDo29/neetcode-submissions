class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map = new Map()
        var c1;
        var c2;
        var i1;
        var i2;

        for (let i = 0; i < nums.length; i++){
            const n = target - nums[i]
            if (map.get(nums[i]) == null){
                map.set(n, i)
            } else {
                i1 = map.get(nums[i])
                i2 = i
                break
            }

        }
        return i1 > i2 ? [i2, i1] : [i1, i2]
    }
}

