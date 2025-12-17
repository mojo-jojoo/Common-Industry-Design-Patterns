class Notification {
    send(message) {
        throw new Error("Method must be implemented");
    }
}

class EmailNotification extends Notification {
    send(message) {
        return `Email sent: ${message}`;
    }
}

class SMSNotification extends Notification {
    send(message) {
        return `SMS sent: ${message}`;
    }
}

class PushNotification extends Notification {
    send(message) {
        return `Push notification sent: ${message}`;
    }
}

class NotificationFactory {
    createNotification(type) {
        switch(type) {
            case 'email':
                return new EmailNotification();
            case 'sms':
                return new SMSNotification();
            case 'push':
                return new PushNotification();
            default:
                throw new Error('Invalid notification type');
        }
    }
}

const factory = new NotificationFactory();
const email = factory.createNotification('email');
const sms = factory.createNotification('sms');
console.log(email.send('Hello via Email'));
console.log(sms.send('Hello via SMS'));