class WeatherStation {
    constructor() {
        this.temperature = 0;
        this.observers = [];
    }
    
    subscribe(observer) {
        this.observers.push(observer);
    }
    
    setTemperature(temp) {
        this.temperature = temp;
        this.notify();
    }
    
    notify() {
        this.observers.forEach(observer => {
            observer.update(this.temperature);
        });
    }
}

class Display {
    constructor(name) {
        this.name = name;
    }
    
    update(temp) {
        console.log(`${this.name} displays: ${temp}°C`);
    }
}

const station = new WeatherStation();
const phone = new Display("Phone");
const tv = new Display("TV");

station.subscribe(phone);
station.subscribe(tv);

station.setTemperature(25);
station.setTemperature(30);