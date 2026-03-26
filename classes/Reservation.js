class Reservation {
    constructor(user, room, startDate, endDate) {
        this._user = user;
        this._room = room;
        this._start = startDate;
        this._end = endDate;
    }

    get user() {
        return this._user;
    }

    get room() {
        return this._room;
    }

    get startDate() {
        return this._start;
    }

    get endDate() {
        return this._end;
    }

    summary() {
        return `${this._user.name} → ${this._room.type} (${this._start} → ${this._end})`;
    }
}


export default Reservation;