class GameCharacter {
    constructor(type, health) {
        this.type = type;
        this.health = health;
        this.loadGraphics();
    }
    
    loadGraphics() {
        console.log(`Loading 3D model for ${this.type}...`);
        this.graphics = `3D_MODEL_${this.type.toUpperCase()}`;
    }
    
    clone() {
        const clone = new GameCharacter();
        clone.type = this.type;
        clone.health = this.health;
        clone.graphics = this.graphics;
        return clone;
    }
    
    attack() {
        return `${this.type} attacks!`;
    }
}

const warrior = new GameCharacter("Warrior", 100);
const warriorClone = warrior.clone();
warriorClone.health = 80;
console.log(warrior.attack());
console.log(warriorClone.attack());