class Computer {
    constructor() {
        this.cpu = null;
        this.ram = null;
        this.storage = null;
    }
    
    toString() {
        return `Computer: CPU=${this.cpu}, RAM=${this.ram}, Storage=${this.storage}`;
    }
}

class ComputerBuilder {
    constructor() {
        this.computer = new Computer();
    }
    
    setCPU(cpu) {
        this.computer.cpu = cpu;
        return this;
    }
    
    setRAM(ram) {
        this.computer.ram = ram;
        return this;
    }
    
    setStorage(storage) {
        this.computer.storage = storage;
        return this;
    }
    
    build() {
        return this.computer;
    }
}

const builder = new ComputerBuilder();
const myPC = builder.setCPU("Intel i7")
                   .setRAM("16GB")
                   .setStorage("512GB SSD")
                   .build();
console.log(myPC.toString());