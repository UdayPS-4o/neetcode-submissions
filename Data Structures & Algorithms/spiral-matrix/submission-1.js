class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[]}
     */
    spiralOrder(matrix) {
        let res = [], m=0, n=0, v=[0,0,0,0], dir=0;
        let maxM = matrix.length-1;
        let maxN = matrix[0].length-1;
        // return console.log({m,n});
        for(let i=0; i<(maxM+1)*(maxN+1); i++){
            res.push(matrix[m][n]);
            console.log({m,n, dir, v ,res: matrix[m][n]})
            if(dir%4==0){ //right
                if(matrix[m][n+1]) n++; else m++;
                if(n == maxN-v[1]) dir++ , v[0]+=1;
            }else
            if(dir%4==1){ //down
                m++;
                if(m == maxM-v[2]) dir++ , v[1]++;
            }else
            if(dir%4==2){ //left 
                n--;
                if(n == v[3]) dir++ , v[2]++;
            }else
            if(dir%4==3){ // up
                m--;
                if(m == v[0]) dir++ , v[3]++;
            }
        }
        console.log(res)
        return res;
    }
}
