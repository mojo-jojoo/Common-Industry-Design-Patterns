class NewsAgency {
    constructor() {
        this.subscribers = [];
    }
    
    subscribe(subscriber) {
        this.subscribers.push(subscriber);
    }
    
    unsubscribe(subscriber) {
        this.subscribers = this.subscribers.filter(s => s !== subscriber);
    }
    
    publish(news) {
        this.subscribers.forEach(subscriber => {
            subscriber.update(news);
        });
    }
}

class Subscriber {
    constructor(name) {
        this.name = name;
    }
    
    update(news) {
        console.log(`${this.name} received: ${news}`);
    }
}

const agency = new NewsAgency();
const ali = new Subscriber("Ali");
const sana = new Subscriber("Sana");

agency.subscribe(ali);
agency.subscribe(sana);

agency.publish("Breaking news!");