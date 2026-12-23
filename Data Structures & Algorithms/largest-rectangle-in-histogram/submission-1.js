class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(h) {
        let s = [];
        let res = 0;
        for(let i=0; i<h.length; i++){
            let idx = i;
            while(s.length > 0 && s.at(-1)[1] > h[i]){
                let height = s.at(-1)[1];
                let width = i - s.at(-1)[0];
                let area = height*width;
                res = Math.max(res, area);
                console.log({s,height,width,area,res})
                let [a,b] = s.pop();
                idx = a; 
            }
            s.push([idx,h[i]]);
        }

        console.log(s)
        s.forEach(e=>{
            res = Math.max(res, e[1] * (h.length - e[0]) );
            console.log({res, e})
        })

        return res;
    }
}
