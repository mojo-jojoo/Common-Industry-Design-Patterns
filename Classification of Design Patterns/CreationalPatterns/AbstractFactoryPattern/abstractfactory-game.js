class Weapon {
    attack() {
        throw new Error("Method must be implemented");
    }
}

class Armor {
    defend() {
        throw new Error("Method must be implemented");
    }
}

class MedievalWeapon extends Weapon {
    attack() {
        return "Swinging sword";
    }
}

class MedievalArmor extends Armor {
    defend() {
        return "Blocking with shield";
    }
}

class FutureWeapon extends Weapon {
    attack() {
        return "Firing laser gun";
    }
}

class FutureArmor extends Armor {
    defend() {
        return "Activating force field";
    }
}

class GameFactory {
    createWeapon() {
        throw new Error("Method must be implemented");
    }
    
    createArmor() {
        throw new Error("Method must be implemented");
    }
}

class MedievalFactory extends GameFactory {
    createWeapon() {
        return new MedievalWeapon();
    }
    
    createArmor() {
        return new MedievalArmor();
    }
}

class FutureFactory extends GameFactory {
    createWeapon() {
        return new FutureWeapon();
    }
    
    createArmor() {
        return new FutureArmor();
    }
}

const era = 'future';
let gameFactory;
if (era === 'medieval') {
    gameFactory = new MedievalFactory();
} else {
    gameFactory = new FutureFactory();
}

const weapon = gameFactory.createWeapon();
const armor = gameFactory.createArmor();
console.log(weapon.attack());
console.log(armor.defend());