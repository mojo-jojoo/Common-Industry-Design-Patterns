class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
        this.id = this.generateId();
    }
    
    generateId() {
        console.log("Generating unique ID...");
        return `PROD_${Date.now()}`;
    }
    
    clone() {
        const clone = new Product();
        clone.name = this.name;
        clone.price = this.price;
        clone.id = this.id;
        return clone;
    }
    
    applyDiscount(percent) {
        this.price = this.price * (1 - percent/100);
        return this;
    }
}

const laptop = new Product("Laptop", 1000);
const laptopClone = laptop.clone();
laptopClone.applyDiscount(10);
console.log(laptop.price);
console.log(laptopClone.price);