class Pizza {
    constructor() {
        this.size = null;
        this.crust = null;
        this.toppings = [];
    }
    
    describe() {
        return `${this.size} pizza with ${this.crust} crust and toppings: ${this.toppings.join(', ')}`;
    }
}

class PizzaBuilder {
    constructor() {
        this.pizza = new Pizza();
    }
    
    setSize(size) {
        this.pizza.size = size;
        return this;
    }
    
    setCrust(crust) {
        this.pizza.crust = crust;
        return this;
    }
    
    addTopping(topping) {
        this.pizza.toppings.push(topping);
        return this;
    }
    
    build() {
        return this.pizza;
    }
}

const pizza = new PizzaBuilder()
    .setSize("Large")
    .setCrust("Thin")
    .addTopping("Cheese")
    .addTopping("Pepperoni")
    .addTopping("Mushrooms")
    .build();
console.log(pizza.describe());