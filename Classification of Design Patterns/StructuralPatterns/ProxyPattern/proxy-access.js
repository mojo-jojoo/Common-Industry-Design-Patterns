class RealService {
    adminAction() {
        return "Admin action performed";
    }
    
    userAction() {
        return "User action performed";
    }
}

class ServiceProxy {
    constructor(service, userRole) {
        this.service = service;
        this.userRole = userRole;
    }
    
    adminAction() {
        if (this.userRole === "admin") {
            return this.service.adminAction();
        }
        return "Access denied! Admin only.";
    }
    
    userAction() {
        return this.service.userAction();
    }
}

const service = new RealService();
const adminProxy = new ServiceProxy(service, "admin");
const userProxy = new ServiceProxy(service, "user");

console.log(adminProxy.adminAction());
console.log(userProxy.adminAction());