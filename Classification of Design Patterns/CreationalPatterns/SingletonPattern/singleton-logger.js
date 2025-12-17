class Logger {
    static instance = null;
    logs = [];
    
    constructor() {
        if (Logger.instance) {
            return Logger.instance;
        }
        Logger.instance = this;
    }
    
    static getInstance() {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }
    
    log(message) {
        const entry = `${new Date().toISOString()} - ${message}`;
        this.logs.push(entry);
        console.log(entry);
    }
    
    getLogs() {
        return this.logs;
    }
}

const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance();
logger1.log("App started");
logger2.log("User logged in");
console.log(logger1.getLogs());
console.log(logger1 === logger2);