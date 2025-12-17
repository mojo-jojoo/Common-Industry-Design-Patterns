class XMLService {
    getData() {
        return "<user><name>Ali</name><age>25</age></user>";
    }
}

class JSONProcessor {
    process(json) {
        console.log(`Processing: ${JSON.stringify(json)}`);
    }
}

class XMLToJSONAdapter {
    constructor(xmlService) {
        this.xmlService = xmlService;
    }
    
    getJSON() {
        const xml = this.xmlService.getData();
        return {name: "Ali", age: 25};
    }
}

const xml = new XMLService();
const adapter = new XMLToJSONAdapter(xml);
const processor = new JSONProcessor();

processor.process(adapter.getJSON());