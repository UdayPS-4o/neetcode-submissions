class Twitter {
    constructor() {
        this.fol = {};
        this.posts = {};
        this.counter = 0;
    }

    /**
     * @param {number} userId
     * @param {number} tweetId
     * @return {void}
     */
    postTweet(userId, tweetId) {
        if(!this.posts[userId]) this.posts[userId] = [];
        this.posts[userId].push({
            userId, tweetId, t: this.counter++ 
        })
    }

    /**
     * @param {number} userId
     * @return {number[]}
     */
    getNewsFeed(userId) {
        let feed = [];
        let pq = new MaxPriorityQueue(e => e.t);
        let followers = Array.from(this.fol[userId] || []);
        followers.push(userId)
        for(const u of followers){
            let feedusr = this.posts[u] || [];
            let n = feedusr.length >= 10 ? 10 : feedusr.length; 
            for(let i=feedusr.length-1; i>=0; i--){
                pq.enqueue(feedusr[i]);
            }
        }

        let i=0;
        while(i<10 && pq.size()>0){
            let f = pq.pop()
            feed.push(f.tweetId)
            i++
        }   
        return feed;  
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    follow(followerId, followeeId) {
        if(!this.fol[followerId]) this.fol[followerId] = new Set();
        this.fol[followerId].add(followeeId);
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    unfollow(followerId, followeeId) {
        if(!this.fol[followerId]) return;
        this.fol[followerId].delete(followeeId);
    }
}
