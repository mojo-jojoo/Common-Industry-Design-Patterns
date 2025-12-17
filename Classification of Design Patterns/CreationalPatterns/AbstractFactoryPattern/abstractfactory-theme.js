class Dialog {
    show() {
        throw new Error("Method must be implemented");
    }
}

class Toolbar {
    display() {
        throw new Error("Method must be implemented");
    }
}

class DarkDialog extends Dialog {
    show() {
        return "Showing dark dialog";
    }
}

class DarkToolbar extends Toolbar {
    display() {
        return "Displaying dark toolbar";
    }
}

class LightDialog extends Dialog {
    show() {
        return "Showing light dialog";
    }
}

class LightToolbar extends Toolbar {
    display() {
        return "Displaying light toolbar";
    }
}

class ThemeFactory {
    createDialog() {
        throw new Error("Method must be implemented");
    }
    
    createToolbar() {
        throw new Error("Method must be implemented");
    }
}

class DarkThemeFactory extends ThemeFactory {
    createDialog() {
        return new DarkDialog();
    }
    
    createToolbar() {
        return new DarkToolbar();
    }
}

class LightThemeFactory extends ThemeFactory {
    createDialog() {
        return new LightDialog();
    }
    
    createToolbar() {
        return new LightToolbar();
    }
}

const theme = 'dark';
let themeFactory;
if (theme === 'dark') {
    themeFactory = new DarkThemeFactory();
} else {
    themeFactory = new LightThemeFactory();
}

const dialog = themeFactory.createDialog();
const toolbar = themeFactory.createToolbar();
console.log(dialog.show());
console.log(toolbar.display());