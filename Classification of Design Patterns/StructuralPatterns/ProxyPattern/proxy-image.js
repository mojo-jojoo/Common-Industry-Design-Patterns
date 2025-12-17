class RealImage {
    constructor(filename) {
        this.filename = filename;
        this.load();
    }
    
    load() {
        console.log(`Loading ${this.filename}...`);
    }
    
    display() {
        console.log(`Displaying ${this.filename}`);
    }
}

class ImageProxy {
    constructor(filename) {
        this.filename = filename;
        this.realImage = null;
    }
    
    display() {
        if (!this.realImage) {
            this.realImage = new RealImage(this.filename);
        }
        this.realImage.display();
    }
}

const image = new ImageProxy("photo.jpg");
console.log("Image created (not loaded yet)");
image.display();
image.display();