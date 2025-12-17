class Chair {
    sit() {
        throw new Error("Method must be implemented");
    }
}

class Sofa {
    lie() {
        throw new Error("Method must be implemented");
    }
}

class ModernChair extends Chair {
    sit() {
        return "Sitting on modern chair";
    }
}

class ModernSofa extends Sofa {
    lie() {
        return "Lying on modern sofa";
    }
}

class VictorianChair extends Chair {
    sit() {
        return "Sitting on victorian chair";
    }
}

class VictorianSofa extends Sofa {
    lie() {
        return "Lying on victorian sofa";
    }
}

class FurnitureFactory {
    createChair() {
        throw new Error("Method must be implemented");
    }
    
    createSofa() {
        throw new Error("Method must be implemented");
    }
}

class ModernFactory extends FurnitureFactory {
    createChair() {
        return new ModernChair();
    }
    
    createSofa() {
        return new ModernSofa();
    }
}

class VictorianFactory extends FurnitureFactory {
    createChair() {
        return new VictorianChair();
    }
    
    createSofa() {
        return new VictorianSofa();
    }
}

const style = 'modern';
let furnitureFactory;
if (style === 'modern') {
    furnitureFactory = new ModernFactory();
} else {
    furnitureFactory = new VictorianFactory();
}

const chair = furnitureFactory.createChair();
const sofa = furnitureFactory.createSofa();
console.log(chair.sit());
console.log(sofa.lie());