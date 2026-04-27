class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let str = s.replace(/[^a-z0-9]/gi, '').toLowerCase()
        //  / / dùng để bao bọc biểu thức regex
        //  [ ] tập hợp kí tự
        //  ^ dùng để phủ định ([^...] -> tất cả những phần tử không thuộc trong tập hợp)
        //  g : flag global
        //  i : case-insensitive (khong quan trọng hoa hay thường)
        let i = 0
        let length = str.length - 1
        while (i <= length / 2){
            if (str.charAt(i) == str.charAt(length - i)){
                i++;
            }else{
                return false
            }
        }
        return true
    }
}
