class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
        this.loadPermissions();
    }
    
    loadPermissions() {
        console.log("Loading permissions from database...");
        this.permissions = ['read', 'write'];
    }
    
    clone() {
        const clone = new User();
        clone.name = this.name;
        clone.email = this.email;
        clone.permissions = [...this.permissions];
        return clone;
    }
    
    display() {
        return `${this.name} (${this.email})`;
    }
}

const original = new User("John", "john@email.com");
const clone1 = original.clone();
clone1.name = "Jane";
console.log(original.display());
console.log(clone1.display());