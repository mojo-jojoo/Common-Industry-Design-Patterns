class CPU {
    start() {
        console.log("CPU starting");
    }
}

class Memory {
    load() {
        console.log("Memory loading");
    }
}

class HardDrive {
    boot() {
        console.log("Hard drive booting");
    }
}

class ComputerFacade {
    constructor() {
        this.cpu = new CPU();
        this.memory = new Memory();
        this.hardDrive = new HardDrive();
    }
    
    start() {
        console.log("Computer starting...");
        this.cpu.start();
        this.memory.load();
        this.hardDrive.boot();
        console.log("Computer ready!");
    }
}

const computer = new ComputerFacade();
computer.start();