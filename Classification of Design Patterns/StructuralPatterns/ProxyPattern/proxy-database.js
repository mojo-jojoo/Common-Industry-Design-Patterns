class RealDatabase {
    query(sql) {
        console.log(`Executing: ${sql}`);
        return `Results for: ${sql}`;
    }
}

class DatabaseProxy {
    constructor() {
        this.database = new RealDatabase();
        this.cache = {};
    }
    
    query(sql) {
        if (this.cache[sql]) {
            console.log(`Cache hit: ${sql}`);
            return this.cache[sql];
        }
        console.log(`Cache miss: ${sql}`);
        const result = this.database.query(sql);
        this.cache[sql] = result;
        return result;
    }
}

const db = new DatabaseProxy();
console.log(db.query("SELECT * FROM users"));
console.log(db.query("SELECT * FROM users"));