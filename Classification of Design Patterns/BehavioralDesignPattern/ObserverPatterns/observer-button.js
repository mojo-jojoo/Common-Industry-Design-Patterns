class Button {
    constructor() {
        this.clickListeners = [];
    }
    
    onClick(listener) {
        this.clickListeners.push(listener);
    }
    
    click() {
        console.log("Button clicked!");
        this.clickListeners.forEach(listener => {
            listener();
        });
    }
}

const button = new Button();

button.onClick(() => {
    console.log("Listener 1: Opening menu");
});

button.onClick(() => {
    console.log("Listener 2: Sending analytics");
});

button.onClick(() => {
    console.log("Listener 3: Playing sound");
});

button.click();