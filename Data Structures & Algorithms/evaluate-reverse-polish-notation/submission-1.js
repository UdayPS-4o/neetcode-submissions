class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let s = [];
        for(let c of tokens){
            if(['+', '-', '*', '/'].includes(c)){
                let b = parseInt(s.pop());
                let a = parseInt(s.pop());
                console.log({a,b,c})
                let res = c == "+" ? a+b : c == "-" ? a-b : c == "/" ? Math.floor(a / b) : Math.floor(a*b) ;
                s.push(res);
            }else{
                s.push(c);
            }
        }
        return s[0];
    }
}
