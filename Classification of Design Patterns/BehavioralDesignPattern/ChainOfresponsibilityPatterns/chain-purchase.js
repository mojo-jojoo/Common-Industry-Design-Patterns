class Approver {
    constructor(name, limit) {
        this.name = name;
        this.limit = limit;
        this.next = null;
    }
    
    setNext(approver) {
        this.next = approver;
    }
    
    approve(amount) {
        if (amount <= this.limit) {
            return `${this.name} approved ${amount}`;
        }
        if (this.next) {
            return this.next.approve(amount);
        }
        return "No one can approve";
    }
}

const teamLead = new Approver("Team Lead", 1000);
const manager = new Approver("Manager", 5000);
const director = new Approver("Director", 20000);

teamLead.setNext(manager);
manager.setNext(director);

console.log(teamLead.approve(500));
console.log(teamLead.approve(3000));
console.log(teamLead.approve(15000));