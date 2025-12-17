class ImperialSystem {
    getHeight() {
        return 72;
    }
}

class MetricSystem {
    showHeight(cm) {
        console.log(`Height: ${cm} cm`);
    }
}

class HeightAdapter {
    constructor(imperial) {
        this.imperial = imperial;
    }
    
    getCentimeters() {
        const inches = this.imperial.getHeight();
        return inches * 2.54;
    }
}

const imperial = new ImperialSystem();
const adapter = new HeightAdapter(imperial);
const metric = new MetricSystem();

metric.showHeight(adapter.getCentimeters());