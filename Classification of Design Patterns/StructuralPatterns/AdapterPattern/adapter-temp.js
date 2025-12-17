class FahrenheitThermometer {
    getTemp() {
        return 98.6;
    }
}

class CelsiusDisplay {
    show(temp) {
        console.log(`${temp}°C`);
    }
}

class TempAdapter {
    constructor(fahrenheitThermo) {
        this.thermo = fahrenheitThermo;
    }
    
    getCelsius() {
        const f = this.thermo.getTemp();
        return (f - 32) * 5/9;
    }
}

const fahr = new FahrenheitThermometer();
const adapter = new TempAdapter(fahr);
const display = new CelsiusDisplay();

display.show(adapter.getCelsius());