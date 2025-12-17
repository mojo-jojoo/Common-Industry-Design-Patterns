class Stock {
    constructor(symbol) {
        this.symbol = symbol;
        this.price = 0;
        this.investors = [];
    }
    
    attach(investor) {
        this.investors.push(investor);
    }
    
    setPrice(newPrice) {
        const oldPrice = this.price;
        this.price = newPrice;
        this.notify(oldPrice, newPrice);
    }
    
    notify(oldPrice, newPrice) {
        this.investors.forEach(investor => {
            investor.update(this.symbol, oldPrice, newPrice);
        });
    }
}

class Investor {
    constructor(name) {
        this.name = name;
    }
    
    update(symbol, oldPrice, newPrice) {
        const change = ((newPrice - oldPrice) / oldPrice * 100).toFixed(2);
        console.log(`${this.name}: ${symbol} ${oldPrice} → ${newPrice} (${change}%)`);
    }
}

const apple = new Stock("AAPL");
const ali = new Investor("Ali");
const sana = new Investor("Sana");

apple.attach(ali);
apple.attach(sana);

apple.setPrice(150);
apple.setPrice(155);