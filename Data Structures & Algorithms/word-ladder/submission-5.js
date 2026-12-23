class Solution {
    /**
     * @param {string} beginWord
     * @param {string} endWord
     * @param {string[]} wordList
     * @return {number}
     */
    ladderLength(beginWord, endWord, wordList) {
        if (!wordList.includes(endWord)) return 0;
        let regx = {};
        if (!wordList.includes(beginWord)) wordList.push(beginWord);
        let n = wordList.length;
        
        for(const word of wordList){
            let splits = [];
            for(let i=0; i<word.length; i++){
                let w = word;
                w = w.slice(0, i) + "*" + w.slice(i + 1);
                if(!regx[w]) regx[w]=[];
                regx[w].push(word);
                splits.push(w)
            }
            regx[word] = splits;
        }


        let q = new Queue();
        let visited = new Set();
        let res = 0;
        q.push(beginWord);

        while(q.size() > 0){
            res++;
            console.log(res,q)
            let sz = q.size();
            for(let i=0; i<sz; i++){
                let word = q.pop();

                for(const splits of regx[word]){
                    for(const w of regx[splits]){
                        if (w == word) continue;
                        if(!visited.has(w)) q.push(w);
                        visited.add(w);
                        if(w == endWord) return res+1;
                    }
                }
            
            }
        }

        return 0
    }
}
