class Employee {
    constructor(name, position) {
        this.name = name;
        this.position = position;
        this.loadBenefits();
    }
    
    loadBenefits() {
        console.log("Loading employee benefits...");
        this.healthInsurance = true;
        this.vacationDays = 20;
    }
    
    clone() {
        const clone = new Employee();
        clone.name = this.name;
        clone.position = this.position;
        clone.healthInsurance = this.healthInsurance;
        clone.vacationDays = this.vacationDays;
        return clone;
    }
    
    promote(newPosition) {
        this.position = newPosition;
        return this;
    }
}

const emp1 = new Employee("Ali", "Developer");
const emp2 = emp1.clone();
emp2.name = "Sana";
emp2.promote("Senior Developer");
console.log(emp1.position);
console.log(emp2.position);