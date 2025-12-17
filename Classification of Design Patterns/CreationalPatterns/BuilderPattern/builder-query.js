class SQLQueryBuilder {
    constructor() {
        this.query = {
            select: [],
            from: '',
            where: [],
            orderBy: ''
        };
    }
    
    select(...columns) {
        this.query.select = columns;
        return this;
    }
    
    from(table) {
        this.query.from = table;
        return this;
    }
    
    where(condition) {
        this.query.where.push(condition);
        return this;
    }
    
    orderBy(column, direction = 'ASC') {
        this.query.orderBy = `${column} ${direction}`;
        return this;
    }
    
    build() {
        let sql = `SELECT ${this.query.select.join(', ')} FROM ${this.query.from}`;
        if (this.query.where.length > 0) {
            sql += ` WHERE ${this.query.where.join(' AND ')}`;
        }
        if (this.query.orderBy) {
            sql += ` ORDER BY ${this.query.orderBy}`;
        }
        return sql;
    }
}

const query = new SQLQueryBuilder()
    .select('id', 'name', 'email')
    .from('users')
    .where('active = 1')
    .where('age > 18')
    .orderBy('name', 'ASC')
    .build();
console.log(query); 