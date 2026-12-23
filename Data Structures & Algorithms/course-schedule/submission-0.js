class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {

        const preMap = Array.from({ length: numCourses }, () => []);
        for(const [a,b] of prerequisites){
            preMap[a].push(b);
        }

        let visit = new Set();

        function dfs(a){
            if(visit.has(a)) return false;
            if(preMap[a].length == 0) return true;

            visit.add(a);
            for(const s of preMap[a]){
                if (!dfs(s)) return false;
            }
            visit.delete(a);

            // preMap[a] = [];
            return true
        }

        for(let i=0; i<numCourses; i++){
            if(preMap[i].length > 0) if(dfs(i)) continue; else return false;
        }

        return true;
    }
}
