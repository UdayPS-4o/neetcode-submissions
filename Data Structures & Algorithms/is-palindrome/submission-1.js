class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isAlphanumeric(char) {
        return (
            (char >= 'a' && char <= 'z') ||
            (char >= 'A' && char <= 'Z') ||
            (char >= '0' && char <= '9')
        );
    }

    isPalindrome(s) {
        let p1 = 0, p2 = s.length-1;
        while(p1 < p2){
            console.log({p1,p2}, [s[p1] , s[p2]])
            while (p1 < p2 && !this.isAlphanumeric(s[p1])) { p1++ }
            while (p2 > p1 && !this.isAlphanumeric(s[p2])) { p2-- }
            
            if(s[p1].toLowerCase() != s[p2].toLowerCase()) return false;  
            p1++; p2--;
        }
        return true;

    }
}
