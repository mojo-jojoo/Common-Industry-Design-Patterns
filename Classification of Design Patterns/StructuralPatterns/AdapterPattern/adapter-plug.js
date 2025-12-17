class UKPlug {
    powerOn() {
        return "240V UK power";
    }
}

class PakistaniSocket {
    connect(power) {
        console.log(`Connected: ${power}`);
    }
}

class UKToPakAdapter {
    constructor(ukPlug) {
        this.ukPlug = ukPlug;
    }
    
    connect() {
        const ukPower = this.ukPlug.powerOn();
        return `${ukPower} converted to 220V Pakistani socket`;
    }
}

const ukPlug = new UKPlug();
const adapter = new UKToPakAdapter(ukPlug);
const socket = new PakistaniSocket();

socket.connect(adapter.connect());