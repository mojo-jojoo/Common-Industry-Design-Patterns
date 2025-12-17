class Logger {
    constructor(level) {
        this.level = level;
        this.next = null;
    }
    
    setNext(logger) {
        this.next = logger;
    }
    
    log(message, severity) {
        if (severity >= this.level) {
            this.write(message);
        }
        if (this.next) {
            this.next.log(message, severity);
        }
    }
    
    write(message) {
        throw new Error("Method must be implemented");
    }
}

class ConsoleLogger extends Logger {
    write(message) {
        console.log("Console:", message);
    }
}

class FileLogger extends Logger {
    write(message) {
        console.log("File:", message);
    }
}

class EmailLogger extends Logger {
    write(message) {
        console.log("Email:", message);
    }
}

const consoleLog = new ConsoleLogger(1);
const fileLog = new FileLogger(2);
const emailLog = new EmailLogger(3);

consoleLog.setNext(fileLog);
fileLog.setNext(emailLog);

consoleLog.log("Info message", 1);
consoleLog.log("Error message", 3);