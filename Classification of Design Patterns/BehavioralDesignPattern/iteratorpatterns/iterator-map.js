class MapIterator {
    constructor(map) {
        this.map = map;
        this.keys = Object.keys(map);
        this.index = 0;
    }
    
    next() {
        if (this.hasNext()) {
            const key = this.keys[this.index];
            const value = this.map[key];
            this.index++;
            return {key, value};
        }
        return null;
    }
    
    hasNext() {
        return this.index < this.keys.length;
    }
}

const data = {name: "Ali", age: 25, city: "Lahore"};
const iterator = new MapIterator(data);

while (iterator.hasNext()) {
    const item = iterator.next();
    console.log(`${item.key}: ${item.value}`);
}