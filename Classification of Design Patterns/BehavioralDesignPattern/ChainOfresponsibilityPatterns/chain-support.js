class SupportHandler {
    constructor() {
        this.nextHandler = null;
    }
    
    setNext(handler) {
        this.nextHandler = handler;
        return handler;
    }
    
    handle(request) {
        if (this.nextHandler) {
            return this.nextHandler.handle(request);
        }
        return null;
    }
}

class JuniorSupport extends SupportHandler {
    handle(request) {
        if (request.level <= 1) {
            return "Junior solved issue";
        }
        return super.handle(request);
    }
}

class SeniorSupport extends SupportHandler {
    handle(request) {
        if (request.level <= 2) {
            return "Senior solved issue";
        }
        return super.handle(request);
    }
}

class Manager extends SupportHandler {
    handle(request) {
        if (request.level <= 3) {
            return "Manager solved issue";
        }
        return super.handle(request);
    }
}

const junior = new JuniorSupport();
const senior = new SeniorSupport();
const manager = new Manager();

junior.setNext(senior).setNext(manager);

console.log(junior.handle({level: 1}));
console.log(junior.handle({level: 2}));
console.log(junior.handle({level: 3}));