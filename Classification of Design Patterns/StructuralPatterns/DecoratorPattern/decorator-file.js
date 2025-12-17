class File {
    read() {
        return "File content";
    }
}

class FileDecorator {
    constructor(file) {
        this.file = file;
    }
    
    read() {
        return this.file.read();
    }
}

class EncryptionDecorator extends FileDecorator {
    read() {
        const content = super.read();
        return `Encrypted(${content})`;
    }
}

class CompressionDecorator extends FileDecorator {
    read() {
        const content = super.read();
        return `Compressed(${content})`;
    }
}

let file = new File();
file = new EncryptionDecorator(file);
file = new CompressionDecorator(file);

console.log(file.read());