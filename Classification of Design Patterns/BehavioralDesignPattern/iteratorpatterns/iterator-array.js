class ArrayIterator {
    constructor(array) {
        this.array = array;
        this.index = 0;
    }
    
    next() {
        if (this.hasNext()) {
            return this.array[this.index++];
        }
        return null;
    }
    
    hasNext() {
        return this.index < this.array.length;
    }
}

const numbers = [10, 20, 30, 40];
const iterator = new ArrayIterator(numbers);

while (iterator.hasNext()) {
    console.log(iterator.next());
}