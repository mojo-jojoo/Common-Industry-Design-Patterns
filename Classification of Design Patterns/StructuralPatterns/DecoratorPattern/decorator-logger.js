class Logger {
    log(message) {
        console.log(message);
    }
}

class LoggerDecorator {
    constructor(logger) {
        this.logger = logger;
    }
    
    log(message) {
        this.logger.log(message);
    }
}

class TimestampDecorator extends LoggerDecorator {
    log(message) {
        const timestamp = new Date().toISOString();
        super.log(`[${timestamp}] ${message}`);
    }
}

class UpperCaseDecorator extends LoggerDecorator {
    log(message) {
        super.log(message.toUpperCase());
    }
}

let logger = new Logger();
logger = new TimestampDecorator(logger);
logger = new UpperCaseDecorator(logger);

logger.log("Hello World");