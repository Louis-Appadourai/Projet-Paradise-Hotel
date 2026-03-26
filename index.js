document.addEventListener("DOMContentLoaded", () => {
  const ROOMS_KEY = "paradise_rooms";
  const RES_KEY = "paradise_reservations";
  
  const selectRoomType = document.getElementById("reservation-room-type");
  const makeReservationBtn = document.getElementById("make-reservation");
  const reservationsContainer = document.getElementById("reservations");
  const inputName = document.getElementById("user-name");
  const inputEmail = document.getElementById("user-email");
  const inputStart = document.getElementById("start-date");
  const inputEnd = document.getElementById("end-date");

  // Tableau des mois en français
  const mois = [
    "janvier", "février", "mars", "avril", "mai", "juin",
    "juillet", "août", "septembre", "octobre", "novembre", "décembre"
  ];

  // Fonction pour formater une date en français (ex: "15 mars 2024")
  function formatDateFr(dateStr) {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr; 
    
    const jour = date.getDate();
    const moisIndex = date.getMonth();
    const annee = date.getFullYear();
    
    return `${jour} ${mois[moisIndex]} ${annee}`;
  }

  // Chargement des données
  const loadRooms = () => {
    try {
      return JSON.parse(localStorage.getItem(ROOMS_KEY)) || [];
    } catch {
      return [];
    }
  };

  const loadReservations = () => {
    try {
      return JSON.parse(localStorage.getItem(RES_KEY)) || [];
    } catch {
      return [];
    }
  };

  const saveReservations = (list) => {
    localStorage.setItem(RES_KEY, JSON.stringify(list));
  };

  // Remplir la liste des chambres
  function populateRoomOptions() {
    const rooms = loadRooms();
    selectRoomType.innerHTML = "";

    if (rooms.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Aucune chambre disponible";
      selectRoomType.appendChild(opt);
      selectRoomType.disabled = true;
      makeReservationBtn.disabled = true;
      return;
    }

    rooms.forEach(room => {
      const opt = document.createElement("option");
      opt.value = room.id || `${room.type}-${room.price}`;
      opt.textContent = `${room.type} - $${room.price}`;
      opt.dataset.description = room.description || room.type;
      selectRoomType.appendChild(opt);
    });

    selectRoomType.disabled = false;
    makeReservationBtn.disabled = false;
  }

  // Afficher les réservations
  function renderReservations() {
    const list = loadReservations();
    reservationsContainer.innerHTML = "";

    if (list.length === 0) {
      reservationsContainer.innerHTML = "<p>Aucune réservation pour l'instant.</p>";
      return;
    }

    list.forEach((r, idx) => {
      const div = document.createElement("div");
      div.className = "reservation-item";
      
      // Formater les dates en français
      const dateDebut = formatDateFr(r.startDate);
      const dateFin = formatDateFr(r.endDate);
      
      div.innerHTML = `
        Réservation pour ${r.userName} (${r.userEmail}) d'une chambre ${r.roomText} du ${dateDebut} au ${dateFin}
        <div style="margin-top:6px;">
          <button class="cancel" data-index="${idx}">Annuler</button>
        </div>
      `;
      reservationsContainer.appendChild(div);
    });
  }

  // Validation des dates
  function datesValid(start, end) {
    const s = new Date(start);
    const e = new Date(end);
    return s instanceof Date && !isNaN(s) && e instanceof Date && !isNaN(e) && s <= e;
  }

  // Créer une réservation
  makeReservationBtn.addEventListener("click", (evt) => {
    evt.preventDefault();

    const userName = inputName.value.trim();
    const userEmail = inputEmail.value.trim();
    const roomOption = selectRoomType.options[selectRoomType.selectedIndex];
    
    const roomText = roomOption ? (roomOption.dataset.description || roomOption.textContent.split(" - ")[0]) : "";
    const roomId = roomOption ? roomOption.value : "";
    const startDate = inputStart.value;
    const endDate = inputEnd.value;

    if (!userName || !userEmail || !roomId) {
      alert("Veuillez compléter tous les champs.");
      return;
    }

    if (!datesValid(startDate, endDate)) {
      alert("Vérifiez les dates (la date de fin doit être après ou égale à la date de début).");
      return;
    }

    const reservations = loadReservations();
    const newRes = {
      id: `${Date.now()}-${Math.floor(Math.random()*1000)}`,
      userName,
      userEmail,
      roomId,
      roomText,
      startDate, // On garde la date originale pour le stockage
      endDate    // On garde la date originale pour le stockage
    };

    reservations.push(newRes);
    saveReservations(reservations);
    renderReservations();

    // Réinitialiser le formulaire
    inputName.value = "";
    inputEmail.value = "";
    inputStart.value = "";
    inputEnd.value = "";
    selectRoomType.selectedIndex = 0;

    alert("Réservation enregistrée !");
  });

  // Annuler une réservation
  reservationsContainer.addEventListener("click", (e) => {
    if (e.target.matches(".cancel")) {
      const idx = Number(e.target.dataset.index);
      const list = loadReservations();
      if (!isNaN(idx) && confirm("Annuler cette réservation ?")) {
        list.splice(idx, 1);
        saveReservations(list);
        renderReservations();
      }
    }
  });

  // Initialisation
  populateRoomOptions();
  renderReservations();

  // Synchronisation entre onglets
  window.addEventListener("storage", (e) => {
    if (e.key === ROOMS_KEY) populateRoomOptions();
    if (e.key === RES_KEY) renderReservations();
  });
});