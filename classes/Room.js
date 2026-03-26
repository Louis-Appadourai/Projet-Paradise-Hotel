class Room {
    constructor(type, price, description = "") {
        this._type = type;
        this._price = price;
        this._description = description;
    }

    get type() {
        return this._type;
    }

    get price() {
        return this._price;
    }

    get description() {
        return this._description;
    }

    set description(text) {
        this._description = text;
    }
}

export default Room;