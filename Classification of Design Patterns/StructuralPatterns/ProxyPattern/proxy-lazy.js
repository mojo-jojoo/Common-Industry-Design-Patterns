class HeavyObject {
    constructor() {
        console.log("Creating heavy object (expensive)...");
    }
    
    operation() {
        console.log("Heavy operation");
    }
}

class LazyProxy {
    constructor() {
        this.heavyObject = null;
    }
    
    operation() {
        if (!this.heavyObject) {
            this.heavyObject = new HeavyObject();
        }
        this.heavyObject.operation();
    }
}

const proxy = new LazyProxy();
console.log("Proxy created, heavy object not yet created");
proxy.operation();
proxy.operation();