class ChatRoom {
    constructor() {
        this.users = [];
        this.messages = [];
    }
    
    join(user) {
        this.users.push(user);
        console.log(`${user.name} joined the chat`);
    }
    
    leave(user) {
        this.users = this.users.filter(u => u !== user);
        console.log(`${user.name} left the chat`);
    }
    
    sendMessage(user, message) {
        const fullMessage = `${user.name}: ${message}`;
        this.messages.push(fullMessage);
        this.notifyUsers(fullMessage);
    }
    
    notifyUsers(message) {
        this.users.forEach(user => {
            user.receive(message);
        });
    }
}

class User {
    constructor(name) {
        this.name = name;
    }
    
    receive(message) {
        console.log(`${this.name} received: ${message}`);
    }
}

const room = new ChatRoom();
const ali = new User("Ali");
const sana = new User("Sana");
const ahmed = new User("Ahmed");

room.join(ali);
room.join(sana);
room.join(ahmed);

room.sendMessage(ali, "Hello everyone!");
room.sendMessage(sana, "Hi Ali!");