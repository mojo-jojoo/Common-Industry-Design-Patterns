class Shape {
    draw() {
        throw new Error("Method must be implemented");
    }
}

class Circle extends Shape {
    draw() {
        return "Drawing a circle ⭕";
    }
}

class Square extends Shape {
    draw() {
        return "Drawing a square ◼️";
    }
}

class Triangle extends Shape {
    draw() {
        return "Drawing a triangle 🔺";
    }
}

class ShapeFactory {
    createShape(type) {
        switch(type) {
            case 'circle':
                return new Circle();
            case 'square':
                return new Square();
            case 'triangle':
                return new Triangle();
            default:
                throw new Error('Invalid shape type');
        }
    }
}

const shapeFactory = new ShapeFactory();
const circle = shapeFactory.createShape('circle');
const square = shapeFactory.createShape('square');
console.log(circle.draw());
console.log(square.draw());