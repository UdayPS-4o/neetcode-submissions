class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const preMap = Array.from({ length: numCourses }, () => []);
        for(const [course,needs] of prerequisites){
            preMap[course].push(needs);
        }

        let inProgress = new Set();
        let done = new Set();
        let res = []

        function dfs(course){
            if(inProgress.has(course)) return false;
            if(done.has(course)) return true;

            inProgress.add(course);
            
            for(const e of preMap[course] || []){
                if(!dfs(e)) return false;
            }

            inProgress.delete(course);
            done.add(course);
            res.push(course)
            return true;
        }

        for(let i=0; i<numCourses; i++){
            if(!dfs(i)) return false;
        }

        return res
    }
}
