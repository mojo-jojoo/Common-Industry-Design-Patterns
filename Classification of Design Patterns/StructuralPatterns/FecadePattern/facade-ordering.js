class Inventory {
    check(item) {
        console.log(`Checking ${item} in inventory`);
        return true;
    }
}

class Payment {
    process(amount) {
        console.log(`Processing $${amount} payment`);
        return true;
    }
}

class Shipping {
    ship(address) {
        console.log(`Shipping to ${address}`);
    }
}

class OrderFacade {
    constructor() {
        this.inventory = new Inventory();
        this.payment = new Payment();
        this.shipping = new Shipping();
    }
    
    placeOrder(item, amount, address) {
        console.log("Placing order...");
        if (this.inventory.check(item)) {
            if (this.payment.process(amount)) {
                this.shipping.ship(address);
                console.log("Order placed!");
            }
        }
    }
}

const orderSystem = new OrderFacade();
orderSystem.placeOrder("Laptop", 1000, "123 Street");