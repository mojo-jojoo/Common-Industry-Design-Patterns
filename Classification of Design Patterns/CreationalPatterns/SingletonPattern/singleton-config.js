class ConfigManager {
    static instance = null;
    settings = {};
    
    constructor() {
        if (ConfigManager.instance) {
            return ConfigManager.instance;
        }
        this.settings = {
            apiUrl: "https://api.example.com",
            timeout: 5000,
            theme: "dark"
        };
        ConfigManager.instance = this;
    }
    
    static getConfig() {
        if (!ConfigManager.instance) {
            ConfigManager.instance = new ConfigManager();
        }
        return ConfigManager.instance;
    }
    
    get(key) {
        return this.settings[key];
    }
    
    set(key, value) {
        this.settings[key] = value;
    }
}

const config1 = ConfigManager.getConfig();
const config2 = ConfigManager.getConfig();
config1.set("theme", "light");
console.log(config2.get("theme"));
console.log(config1 === config2);