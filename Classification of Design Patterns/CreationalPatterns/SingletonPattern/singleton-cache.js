class CacheManager {
    static instance = null;
    cache = new Map();
    
    constructor() {
        if (CacheManager.instance) {
            return CacheManager.instance;
        }
        CacheManager.instance = this;
    }
    
    static getInstance() {
        if (!CacheManager.instance) {
            CacheManager.instance = new CacheManager();
        }
        return CacheManager.instance;
    }
    
    set(key, value) {
        this.cache.set(key, value);
    }
    
    get(key) {
        return this.cache.get(key);
    }
    
    clear() {
        this.cache.clear();
    }
    
    size() {
        return this.cache.size;
    }
}

const cache1 = CacheManager.getInstance();
const cache2 = CacheManager.getInstance();
cache1.set("user1", { name: "John" });
console.log(cache2.get("user1"));
console.log(cache1 === cache2);
console.log(cache1.size());