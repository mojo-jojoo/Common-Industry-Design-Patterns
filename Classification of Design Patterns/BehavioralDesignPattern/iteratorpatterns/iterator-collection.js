class Collection {
    constructor() {
        this.items = [];
    }
    
    add(item) {
        this.items.push(item);
    }
    
    getIterator() {
        return new CollectionIterator(this.items);
    }
}

class CollectionIterator {
    constructor(items) {
        this.items = items;
        this.index = 0;
    }
    
    next() {
        return this.items[this.index++];
    }
    
    hasNext() {
        return this.index < this.items.length;
    }
}

const collection = new Collection();
collection.add("Apple");
collection.add("Banana");
collection.add("Cherry");

const iterator = collection.getIterator();
while (iterator.hasNext()) {
    console.log(iterator.next());
}