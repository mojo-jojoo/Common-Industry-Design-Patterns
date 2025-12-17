class Notification {
    send(message) {
        return message;
    }
}

class NotificationDecorator {
    constructor(notification) {
        this.notification = notification;
    }
    
    send(message) {
        return this.notification.send(message);
    }
}

class SMSDecorator extends NotificationDecorator {
    send(message) {
        const result = super.send(message);
        return `${result} + SMS sent`;
    }
}

class EmailDecorator extends NotificationDecorator {
    send(message) {
        const result = super.send(message);
        return `${result} + Email sent`;
    }
}

let notif = new Notification();
notif = new SMSDecorator(notif);
notif = new EmailDecorator(notif);

console.log(notif.send("Hello"));