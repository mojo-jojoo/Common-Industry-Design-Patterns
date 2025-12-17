class Button {
    render() {
        throw new Error("Method must be implemented");
    }
}

class Checkbox {
    render() {
        throw new Error("Method must be implemented");
    }
}

class WinButton extends Button {
    render() {
        return "Windows Button";
    }
}

class WinCheckbox extends Checkbox {
    render() {
        return "Windows Checkbox";
    }
}

class MacButton extends Button {
    render() {
        return "Mac Button";
    }
}

class MacCheckbox extends Checkbox {
    render() {
        return "Mac Checkbox";
    }
}

class GUIFactory {
    createButton() {
        throw new Error("Method must be implemented");
    }
    
    createCheckbox() {
        throw new Error("Method must be implemented");
    }
}

class WinFactory extends GUIFactory {
    createButton() {
        return new WinButton();
    }
    
    createCheckbox() {
        return new WinCheckbox();
    }
}

class MacFactory extends GUIFactory {
    createButton() {
        return new MacButton();
    }
    
    createCheckbox() {
        return new MacCheckbox();
    }
}

const os = 'mac';
let factory;
if (os === 'win') {
    factory = new WinFactory();
} else {
    factory = new MacFactory();
}

const button = factory.createButton();
const checkbox = factory.createCheckbox();
console.log(button.render());
console.log(checkbox.render());