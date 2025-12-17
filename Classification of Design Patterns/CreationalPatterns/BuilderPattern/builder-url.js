class URLBuilder {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
        this.params = {};
        this.path = '';
    }
    
    addPath(path) {
        this.path += '/' + path;
        return this;
    }
    
    addParam(key, value) {
        this.params[key] = value;
        return this;
    }
    
    build() {
        let url = this.baseUrl + this.path;
        const paramString = Object.entries(this.params)
            .map(([k, v]) => `${k}=${v}`)
            .join('&');
        if (paramString) {
            url += '?' + paramString;
        }
        return url;
    }
}

const url = new URLBuilder('https://api.example.com')
    .addPath('users')
    .addPath('profile')
    .addParam('id', '123')
    .addParam('format', 'json')
    .build();
console.log(url);