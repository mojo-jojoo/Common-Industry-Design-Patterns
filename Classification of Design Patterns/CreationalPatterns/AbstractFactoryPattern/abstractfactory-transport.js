class Car {
    drive() {
        throw new Error("Method must be implemented");
    }
}

class Bike {
    ride() {
        throw new Error("Method must be implemented");
    }
}

class LuxuryCar extends Car {
    drive() {
        return "Driving luxury car";
    }
}

class LuxuryBike extends Bike {
    ride() {
        return "Riding luxury bike";
    }
}

class EconomyCar extends Car {
    drive() {
        return "Driving economy car";
    }
}

class EconomyBike extends Bike {
    ride() {
        return "Riding economy bike";
    }
}

class TransportFactory {
    createCar() {
        throw new Error("Method must be implemented");
    }
    
    createBike() {
        throw new Error("Method must be implemented");
    }
}

class LuxuryFactory extends TransportFactory {
    createCar() {
        return new LuxuryCar();
    }
    
    createBike() {
        return new LuxuryBike();
    }
}

class EconomyFactory extends TransportFactory {
    createCar() {
        return new EconomyCar();
    }
    
    createBike() {
        return new EconomyBike();
    }
}

const budget = 'luxury';
let transportFactory;
if (budget === 'luxury') {
    transportFactory = new LuxuryFactory();
} else {
    transportFactory = new EconomyFactory();
}

const car = transportFactory.createCar();
const bike = transportFactory.createBike();
console.log(car.drive());
console.log(bike.ride());