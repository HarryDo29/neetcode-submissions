class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) { // two map
        if (s.length != t.length){
            return false
        }
        
        const sMap = new Map()
        const tMap = new Map()

        for (let i = 0; i< t.length; i++){
            sMap.set(s[i], (sMap.get(s[i]) || 0) + 1)
            tMap.set(t[i], (tMap.get(t[i]) || 0) + 1)
        }

        if (sMap.size != tMap.size) return false

        for (let [ch, val] of sMap){
            if (tMap.get(ch) != val) return false
        }
        return true
    }
}
