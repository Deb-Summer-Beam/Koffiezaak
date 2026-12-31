import { listenersToevoegen, valideerVelden } from "./validatie.js";
import { pastAanTafel, isTafelBezet } from "./tafel.js";

// --GEGEVENS--
const vandaagFormat = new Date().toLocaleDateString('sv-SE'); // formaat: yyyy-mm-dd

// --JSON OPHALEN--
async function haalOpeningstijdenOp() {
  const response = await fetch("json/openingstijden.json");
  if (!response.ok) {
    throw new Error(`Bestand niet geladen: ${response.status}`);
  }
  return response.json();
}

const openingstijdenData = haalOpeningstijdenOp();

const velden = [
  "naam",
  "email",
  "telefoon",
  "datum",
  "tijd",
  "personen"
];


// --PAGINA ELEMENTEN--
const reserveerFormulier = document.getElementById("reserveerFormulier");
const datumVeld = document.getElementById("datum");
const tijdVeld = document.getElementById("tijd");
const datumMelding = document.getElementById("datumMelding");
const reserveerBevestiging = document.getElementById("reserveerBevestiging");


// --KNOPPEN EN EVENTLISTENERS--
datumVeld.min = vandaagFormat; // enkel datums van vandaag of in de toekomst

// Voegt voor elk veld eventListeners 'blur' en 'input' toe wanneer de pagina laadt
velden.forEach(listenersToevoegen);

datumVeld.addEventListener("change", async () => {
  if (datumVeld.value === "") {
    datumMelding.textContent = "Kies eerst een datum.";
    tijdVeld.disabled = true;
    tijdVeld.replaceChildren();
    const eersteOptie = document.createElement("option");
    eersteOptie.value = "";
    eersteOptie.textContent = "-- Kies eerst een datum --";
    tijdVeld.appendChild(eersteOptie);
    return;
  }

  let data;
  try {
    data = await openingstijdenData;
  } catch {
    datumMelding.textContent = "Openingstijden konden niet worden geladen.";
    tijdVeld.disabled = true;
    return;
  }

  const gekozenDatum = new Date(`${datumVeld.value}T00:00`);
  const weekdag = gekozenDatum.toLocaleDateString("nl-NL", { weekday: "long" });
  const tijdenVandaag = data.dagenOpen[weekdag];

  const gekozenDag = gekozenDatum.getDate();
  const gekozenMaand = gekozenDatum.getMonth() + 1;

  const gesloten = data.dagenGesloten.some(
    geslotenDag => geslotenDag.dag === gekozenDag && geslotenDag.maand === gekozenMaand
  );

  if (gesloten) {
    datumMelding.textContent = "Helaas, we zijn gesloten op deze dag.";
    tijdVeld.disabled = true;
  } else {
    datumMelding.textContent = "";
    tijdVeld.disabled = false;

    tijdVeld.replaceChildren();

    const eersteOptie = document.createElement("option");
    eersteOptie.value = "";
    eersteOptie.textContent = "-- Kies een tijd --";
    tijdVeld.appendChild(eersteOptie);

    let openUur = parseInt(tijdenVandaag.open);
    const dichtUur = parseInt(tijdenVandaag.sluit);

    // openUur van vandaag aanpassen naar huidige tijd +1 uur
    const huidigUur = new Date().getHours();

    if (datumVeld.value === vandaagFormat && huidigUur >= openUur) {
      openUur = huidigUur + 1;
    }

    if (openUur >= dichtUur) {
      datumMelding.textContent = "Vandaag kan er niet meer gereserveerd worden.";
      tijdVeld.disabled = true;
    }

    for (let tijdUur = openUur; tijdUur < dichtUur; tijdUur++) {
      const uurTekst = String(tijdUur).padStart(2, "0");

      const optieHeel = document.createElement("option");
      optieHeel.value = uurTekst + ":00";
      optieHeel.textContent = uurTekst + ":00";
      tijdVeld.appendChild(optieHeel);

      const optieHalf = document.createElement("option");
      optieHalf.value = uurTekst + ":30";
      optieHalf.textContent = uurTekst + ":30";
      tijdVeld.appendChild(optieHalf);
    }
  }
});

reserveerFormulier.addEventListener("submit", (event) => {
  event.preventDefault();
  reserveerBevestiging.textContent = "";

  if (!valideerVelden(velden)) {
    return;
  }

  //gesloten dag; een veld dat op slot staat controleert de browser niet. 
  if (tijdVeld.disabled === true) {
    reserveerBevestiging.textContent = datumMelding.textContent;
    return;
  }

  //Gegevens ophalen
  const naam = document.getElementById("naam").value;
  const personen = document.getElementById("personen").value;

  // Tafel reserveren checks
  if (isTafelBezet(1, datumVeld.value, tijdVeld.value)) {
    reserveerBevestiging.textContent = "Helaas, deze tafel is al bezet op de gekozen datum en tijd.";
    return;
  }

  // Stop de reservering als de groep niet aan een tafel met vier zitplaatsen past.
  if (!pastAanTafel(4, personen)) {
    reserveerBevestiging.textContent = "Helaas, er is geen tafel beschikbaar voor dit aantal personen.";
    return;
  }

  const datumNL = new Date(datumVeld.value).toLocaleDateString("nl-NL");
  reserveerBevestiging.textContent =
    "Bedankt " + naam.trim() + "! Je tafel voor " + personen + " op " + datumNL + " om " + tijdVeld.value + " is gereserveerd.";

  // Formulier leegmaken na verzenden
  reserveerFormulier.reset();
  datumMelding.textContent = "";
  tijdVeld.replaceChildren();
  const startOptie = document.createElement("option");
  startOptie.value = "";
  startOptie.textContent = "-- Kies eerst een datum --";
  tijdVeld.appendChild(startOptie);
  tijdVeld.disabled = true;
});
