class Person {
    constructor() {
        this.firstName = null;
        this.lastName = null;
        this.age = null;
        this.address = null;
    }
    
    getInfo() {
        return `${this.firstName} ${this.lastName}, Age: ${this.age}, Address: ${this.address}`;
    }
}

class PersonBuilder {
    constructor() {
        this.person = new Person();
    }
    
    setName(firstName, lastName) {
        this.person.firstName = firstName;
        this.person.lastName = lastName;
        return this;
    }
    
    setAge(age) {
        this.person.age = age;
        return this;
    }
    
    setAddress(address) {
        this.person.address = address;
        return this;
    }
    
    build() {
        return this.person;
    }
}

const person = new PersonBuilder()
    .setName('Ali', 'Khan')
    .setAge(25)
    .setAddress('Lahore, Pakistan')
    .build();
console.log(person.getInfo());