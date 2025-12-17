class Document {
    render() {
        throw new Error("Method must be implemented");
    }
}

class PDFDocument extends Document {
    render() {
        return "Rendering PDF document";
    }
}

class WordDocument extends Document {
    render() {
        return "Rendering Word document";
    }
}

class ExcelDocument extends Document {
    render() {
        return "Rendering Excel document";
    }
}

class DocumentFactory {
    createDocument(type) {
        switch(type) {
            case 'pdf':
                return new PDFDocument();
            case 'word':
                return new WordDocument();
            case 'excel':
                return new ExcelDocument();
            default:
                throw new Error('Invalid document type');
        }
    }
}

const docFactory = new DocumentFactory();
const pdf = docFactory.createDocument('pdf');
const word = docFactory.createDocument('word');
console.log(pdf.render());
console.log(word.render());