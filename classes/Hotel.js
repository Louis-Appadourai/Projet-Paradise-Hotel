import Room from "./Room.js";
import Reservation from "./Reservation.js";

class Hotel {

    constructor() {
        this._rooms = [];
        this._reservations = [];
    }

    // --- Chambres ----------------------------------------------------

    addRoom(room) {
        this._rooms.push(room);
    }

    removeRoom(index) {
        this._rooms.splice(index, 1);
    }

    get rooms() {
        return this._rooms;
    }

    // --- Réservations ------------------------------------------------

    addReservation(res) {
        this._reservations.push(res);
    }

    get reservations() {
        return this._reservations;
    }

    // --- Chargement depuis localStorage ------------------------------

    loadRooms(data) {
        data.forEach(item => {
            const room = new Room(item._type, item._price, item._description);
            this._rooms.push(room);
        });
    }

    loadReservations(data) {
        data.forEach(r => {
            const res = new Reservation(
                r._user,
                new Room(r._room._type, r._room._price, r._room._description),
                r._start,
                r._end
            );
            this._reservations.push(res);
        });
    }
}


export default Hotel;
