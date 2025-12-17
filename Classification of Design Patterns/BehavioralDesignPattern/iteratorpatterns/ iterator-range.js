class RangeIterator {
    constructor(start, end, step = 1) {
        this.start = start;
        this.end = end;
        this.step = step;
        this.current = start;
    }
    
    next() {
        if (this.hasNext()) {
            const value = this.current;
            this.current += this.step;
            return value;
        }
        return null;
    }
    
    hasNext() {
        return this.current <= this.end;
    }
}

const range = new RangeIterator(1, 5);

while (range.hasNext()) {
    console.log(range.next());
}