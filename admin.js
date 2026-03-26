class Room {
  constructor(type = "simple", price = 0, description = "") {
    this._type = type;
    this._price = Number(price);
    this._description = description;
    this._id = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }

  get id() { 
    return this._id; 
  }
  
  get type() { 
    return this._type; 
  }
  
  set type(value) { 
    this._type = value; 
  }
  
  get price() { 
    return this._price; 
  }
  
  set price(value) { 
    this._price = Number(value); 
  }
  
  get description() { 
    return this._description; 
  }
  
  set description(value) { 
    this._description = value; 
  }

  toJSON() {
    return {
      id: this._id,
      type: this._type,
      price: this._price,
      description: this._description
    };
  }

  static fromObject(obj) {
    const r = new Room(obj.type, obj.price, obj.description || "");
    r._id = obj.id || r._id;
    return r;
  }
}

class Hotel {
  constructor(storageKey = "paradise_rooms") {
    this.storageKey = storageKey;
    this.rooms = this.loadRooms();
  }

  addRoom(room) {
    this.rooms.push(room);
    this.saveRooms();
  }

  removeRoom(id) {
    this.rooms = this.rooms.filter(r => r.id !== id);
    this.saveRooms();
  }

  getRooms() {
    return this.rooms.slice();
  }

  saveRooms() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.rooms.map(r => r.toJSON())));
  }

  loadRooms() {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return [];
    try {
      return JSON.parse(raw).map(obj => Room.fromObject(obj));
    }
    catch (e) {
      console.error("Erreur lors du chargement:", e);
      return [];
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const hotel = new Hotel();
  const addBtn = document.getElementById("add-room");
  const roomsContainer = document.getElementById("rooms");

  function readForm() {
    const typeRadio = document.querySelector('input[name="room-type"]:checked');
    const type = typeRadio ? typeRadio.value : "simple";
    const price = Number(document.getElementById("room-price").value) || 0;
    const vueMer = document.getElementById("vue-mer").checked;
    const desc = `${type}${vueMer ? ", vue mer" : ""}`;
    return { type, price, desc };
  }

  function renderRooms() {
    roomsContainer.innerHTML = "";
    const rooms = hotel.getRooms();

    if (rooms.length === 0) {
      roomsContainer.innerHTML = "<p>Aucune chambre pour l'instant.</p>";
      return;
    }

    rooms.forEach(room => {
      const div = document.createElement("div");
      div.className = "room-item";
      div.dataset.id = room.id;
      div.innerHTML = `
        <p>Chambre ${room.description} - ${room.price}$/nuit</p>
        <div style="margin-top:6px;">
          <button class="delete-room" data-id="${room.id}">Supprimer</button>
        </div>
      `;
      roomsContainer.appendChild(div);
    });
  }

  roomsContainer.addEventListener("click", (e) => {
    if (e.target.matches(".delete-room")) {
      const id = e.target.dataset.id;
      if (id && confirm("Supprimer cette chambre ?")) {
        hotel.removeRoom(id);
        renderRooms();
      }
    }
  });

  addBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const { type, price, desc } = readForm();

    if (price <= 0) {
      alert("Veuillez saisir un prix valide (> 0).");
      return;
    }

    hotel.addRoom(new Room(type, price, desc));
    document.getElementById("room-price").value = "";
    renderRooms();
  });

  renderRooms();
});
