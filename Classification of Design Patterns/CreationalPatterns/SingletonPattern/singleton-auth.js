class AuthService {
    static instance = null;
    currentUser = null;
    
    constructor() {
        if (AuthService.instance) {
            return AuthService.instance;
        }
        AuthService.instance = this;
    }
    
    static getService() {
        if (!AuthService.instance) {
            AuthService.instance = new AuthService();
        }
        return AuthService.instance;
    }
    
    login(username) {
        this.currentUser = { username, token: "xyz123" };
        console.log(`${username} logged in`);
    }
    
    logout() {
        this.currentUser = null;
        console.log("User logged out");
    }
    
    getUser() {
        return this.currentUser;
    }
    
    isAuthenticated() {
        return this.currentUser !== null;
    }
}

const auth1 = AuthService.getService();
const auth2 = AuthService.getService();
auth1.login("ali");
console.log(auth2.getUser());
console.log(auth2.isAuthenticated());
console.log(auth1 === auth2);   