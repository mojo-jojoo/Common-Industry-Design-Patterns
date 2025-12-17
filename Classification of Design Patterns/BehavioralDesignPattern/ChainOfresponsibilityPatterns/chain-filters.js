class Filter {
    constructor() {
        this.next = null;
    }
    
    setNext(filter) {
        this.next = filter;
    }
    
    process(text) {
        if (this.next) {
            return this.next.process(text);
        }
        return text;
    }
}

class TrimFilter extends Filter {
    process(text) {
        const trimmed = text.trim();
        return super.process(trimmed);
    }
}

class LowerCaseFilter extends Filter {
    process(text) {
        const lower = text.toLowerCase();
        return super.process(lower);
    }
}

class ReplaceFilter extends Filter {
    process(text) {
        const replaced = text.replace(/bad/g, "good");
        return super.process(replaced);
    }
}

const trim = new TrimFilter();
const lower = new LowerCaseFilter();
const replace = new ReplaceFilter();

trim.setNext(lower);
lower.setNext(replace);

const result = trim.process("  BAD text with BAD words  ");
console.log(result);