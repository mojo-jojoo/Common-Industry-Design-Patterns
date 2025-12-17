class AppSettings {
    constructor(theme, language) {
        this.theme = theme;
        this.language = language;
        this.loadDefaults();
    }
    
    loadDefaults() {
        console.log("Loading default configurations...");
        this.fontSize = 14;
        this.notifications = true;
    }
    
    clone() {
        const clone = new AppSettings();
        clone.theme = this.theme;
        clone.language = this.language;
        clone.fontSize = this.fontSize;
        clone.notifications = this.notifications;
        return clone;
    }
    
    getSettings() {
        return {
            theme: this.theme,
            language: this.language,
            fontSize: this.fontSize
        };
    }
}

const defaultSettings = new AppSettings("dark", "en");
const userSettings = defaultSettings.clone();
userSettings.theme = "light";
console.log(defaultSettings.getSettings());
console.log(userSettings.getSettings());