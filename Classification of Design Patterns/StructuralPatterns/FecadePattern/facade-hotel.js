class Reception {
    checkIn(name) {
        console.log(`${name} checked in`);
    }
}

class Housekeeping {
    clean(room) {
        console.log(`Room ${room} cleaned`);
    }
}

class RoomService {
    deliver(order) {
        console.log(`${order} delivered`);
    }
}

class HotelFacade {
    constructor() {
        this.reception = new Reception();
        this.housekeeping = new Housekeeping();
        this.roomService = new RoomService();
    }
    
    bookStay(name, room) {
        this.reception.checkIn(name);
        this.housekeeping.clean(room);
        this.roomService.deliver("Welcome drink");
        console.log("Stay booked successfully!");
    }
}

const hotel = new HotelFacade();
hotel.bookStay("Ali", 101);