class Vehicle {
    drive() {
        throw new Error("Method must be implemented");
    }
}

class Car extends Vehicle {
    drive() {
        return "Driving a car 🚗";
    }
}

class Bike extends Vehicle {
    drive() {
        return "Riding a bike 🏍️";
    }
}

class Truck extends Vehicle {
    drive() {
        return "Driving a truck 🚚";
    }
}

class VehicleFactory {
    createVehicle(type) {
        switch(type) {
            case 'car':
                return new Car();
            case 'bike':
                return new Bike();
            case 'truck':
                return new Truck();
            default:
                throw new Error('Invalid vehicle type');
        }
    }
}

const vehicleFactory = new VehicleFactory();
const car = vehicleFactory.createVehicle('car');
const bike = vehicleFactory.createVehicle('bike');
console.log(car.drive());
console.log(bike.drive());