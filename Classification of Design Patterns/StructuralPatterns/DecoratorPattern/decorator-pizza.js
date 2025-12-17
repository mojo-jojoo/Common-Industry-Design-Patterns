class Pizza {
    getPrice() {
        return 10;
    }
    
    getDescription() {
        return "Basic pizza";
    }
}

class ToppingDecorator {
    constructor(pizza) {
        this.pizza = pizza;
    }
    
    getPrice() {
        return this.pizza.getPrice();
    }
    
    getDescription() {
        return this.pizza.getDescription();
    }
}

class CheeseDecorator extends ToppingDecorator {
    getPrice() {
        return this.pizza.getPrice() + 3;
    }
    
    getDescription() {
        return this.pizza.getDescription() + " + Cheese";
    }
}

class PepperoniDecorator extends ToppingDecorator {
    getPrice() {
        return this.pizza.getPrice() + 4;
    }
    
    getDescription() {
        return this.pizza.getDescription() + " + Pepperoni";
    }
}

let pizza = new Pizza();
pizza = new CheeseDecorator(pizza);
pizza = new PepperoniDecorator(pizza);

console.log(`${pizza.getDescription()} = $${pizza.getPrice()}`);