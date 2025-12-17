class Validator {
    constructor() {
        this.next = null;
    }
    
    setNext(validator) {
        this.next = validator;
    }
    
    validate(data) {
        if (this.next) {
            return this.next.validate(data);
        }
        return true;
    }
}

class EmailValidator extends Validator {
    validate(data) {
        if (!data.email.includes('@')) {
            return false;
        }
        return super.validate(data);
    }
}

class PasswordValidator extends Validator {
    validate(data) {
        if (data.password.length < 6) {
            return false;
        }
        return super.validate(data);
    }
}

class AgeValidator extends Validator {
    validate(data) {
        if (data.age < 18) {
            return false;
        }
        return super.validate(data);
    }
}

const emailCheck = new EmailValidator();
const passwordCheck = new PasswordValidator();
const ageCheck = new AgeValidator();

emailCheck.setNext(passwordCheck);
passwordCheck.setNext(ageCheck);

const user1 = {email: "test@email.com", password: "123456", age: 20};
const user2 = {email: "invalid", password: "123", age: 20};

console.log(emailCheck.validate(user1));
console.log(emailCheck.validate(user2));