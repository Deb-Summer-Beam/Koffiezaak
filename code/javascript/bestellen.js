import { listenersToevoegen, valideerVelden } from "./validatie.js";


// --GEGEVENS--
let menuProducten = [];
let winkelwagen = haalOpgeslagenWinkelwagenOp();
let winkelwagenTotaal = 0;

const velden = [
    "naam",
    "email",
    "telefoon",
    "adres",
    "postcode",
    "plaats"
];


// --PAGINA ELEMENTEN--
const productKeuzelijst = document.getElementById("product");
const aantalVeld = document.getElementById("aantal");
const productFout = document.getElementById("product-fout");
const bestelBevestiging = document.getElementById("bestelbevestiging");

const toevoegenBtn = document.getElementById("toevoegenBtn");
const winkelwagenLijst = document.getElementById("winkelwagenLijst");
const totaalTekstBestelling = document.getElementById("totaalTekstBestelling");

const controleerBtn = document.getElementById("controleerBtn");
const controleOverzicht = document.getElementById("controleOverzicht");
const bestelFormulier = document.getElementById("bestelFormulier");


// --MENU--
// Productgegevens ophalen uit JSON
async function haalMenuProductenOp() {
    try {
        const response = await fetch("json/menu-groep.json");

        if (!response.ok) {
            throw new Error("Producten laden mislukt: " + response.status);
        }

        const producten = await response.json();

        return producten;

    } catch (error) {
        console.error("Fout bij ophalen producten:", error);

        productFout.textContent = "De producten konden niet worden geladen. Probeer de pagina opnieuw op te laden";

        return null;
    }
}

// Productkeuzelijst vanuit JSON vullen
function vulProductKeuzelijst(producten) {

    // Producten uit de JSON toevoegen
    producten.forEach(function (item) {
        const heeftNaam = typeof item.naam === "string" && item.naam.trim() !== "";
        if (!heeftNaam) {
            console.warn("Ongeldig product zonder naam:", item);
            return;
        }

        const heeftPrijs = typeof item.prijs === "number";

        const optie = document.createElement("option");
        optie.value = item.naam;

        if (heeftPrijs) {
            optie.textContent = item.naam + " - " + formatteerPrijs(item.prijs);
        } else {
            console.warn("Ongeldig product zonder geldige prijs:", item);
            optie.textContent = item.naam + " - prijs niet beschikbaar";
            optie.disabled = true;
        }

        productKeuzelijst.appendChild(optie);

    });
}


// --PRIJZEN--
function berekenTotaal(prijs, aantal) {
    return prijs * aantal;
}

function formatteerPrijs(bedrag) {
    return bedrag.toLocaleString("nl-NL", { style: "currency", currency: "EUR" });
}


// --WINKELWAGEN--
// Opgeslagen winkelwagen ophalen
function haalOpgeslagenWinkelwagenOp() {
    const winkelwagen = JSON.parse(
        sessionStorage.getItem("winkelwagen") || "[]"
    );
    return winkelwagen;
}

function slaWinkelwagenOp() {
    sessionStorage.setItem("winkelwagen", JSON.stringify(winkelwagen));
}

function toonWinkelwagen() {
    winkelwagenTotaal = 0;
    winkelwagenLijst.textContent = "";
    controleOverzicht.textContent = "";

    winkelwagen.forEach(function (itemInWinkelwagen) {
        // Zoek door het menu naar het product met de naam van itemInWinkelwagen
        const gevondenProduct = menuProducten.find(function (itemInMenu) {
            return itemInMenu.naam === itemInWinkelwagen.naam;
        });

        if (!gevondenProduct) {
            return;
        }
        // Gebruik de prijs uit het menu om het totaalbedrag enkel van dit artikel te berekenen
        const regelTotaal = berekenTotaal(gevondenProduct.prijs, itemInWinkelwagen.aantal);
        winkelwagenTotaal += regelTotaal;

        // Maak alle elementen aan voor een regel het besteloverzicht, inclusief verwijderknop
        const regel = document.createElement("li");
        regel.textContent = `${itemInWinkelwagen.aantal}x ${itemInWinkelwagen.naam} - ${formatteerPrijs(regelTotaal)}`;
        const verwijderKnop = document.createElement("button");
        verwijderKnop.classList.add('verwijderBtn');
        verwijderKnop.type = "button";
        verwijderKnop.textContent = "Verwijderen";
        verwijderKnop.addEventListener("click", function () {
            verwijderProduct(itemInWinkelwagen.naam);
        });
        regel.appendChild(verwijderKnop);
        winkelwagenLijst.appendChild(regel);
    });
    totaalTekstBestelling.textContent = `Totaal bestelling: ${formatteerPrijs(winkelwagenTotaal)}`;
}

function verwijderProduct(naam) {
    // Filter items weg die overeenkomen met de naam van het verwijderde product
    winkelwagen = winkelwagen.filter(function (itemInWinkelwagen) {
        return itemInWinkelwagen.naam !== naam;
    });
    slaWinkelwagenOp();
    toonWinkelwagen();
}


// --CONTROLEOVERZICHT--
// Maak een nieuwe regel met element type en text als parameters
function voegRegelToe(type, tekst) {
    const regelElement = document.createElement(type);
    regelElement.textContent = tekst;
    controleOverzicht.appendChild(regelElement);
}

function voegProductRegelToe(product) {
    voegRegelToe("p", `${product.aantal}x ${product.naam}`);
}

// Controleoverzicht opbouwen
function toonControleOverzicht() {
    const naam = document.getElementById("naam").value;
    const email = document.getElementById("email").value;
    const telefoon = document.getElementById("telefoon").value;
    const adres = document.getElementById("adres").value;
    const postcode = document.getElementById("postcode").value;
    const plaats = document.getElementById("plaats").value;
    controleOverzicht.textContent = "";

    voegRegelToe("h3", "Controleer je gegevens");
    voegRegelToe("p", `Naam: ${naam}`);
    voegRegelToe("p", `E-mail: ${email}`);
    voegRegelToe("p", `Telefoon: ${telefoon}`);
    voegRegelToe("p", `Adres: ${adres}`);
    voegRegelToe("p", `Postcode: ${postcode}`);
    voegRegelToe("p", `Plaats: ${plaats}`);
    voegRegelToe("h3", "Jouw bestelling");

    winkelwagen.forEach(voegProductRegelToe);

    voegRegelToe("p", "Totaal bestelling: " + formatteerPrijs(winkelwagenTotaal));
}


// --KNOPPEN EN EVENTLISTENERS--
// Voegt voor elk veld een eventListener 'blur' toe wanneer de pagina laadt
velden.forEach(listenersToevoegen);

toevoegenBtn.addEventListener("click", () => {
    bestelBevestiging.textContent = "";

    if (!valideerVelden(["aantal", "product"])) {
        return;
    }

    const gekozenProductNaam = productKeuzelijst.value;
    const gekozenAantal = Number(aantalVeld.value);
    const gekozenProduct = menuProducten.find(function (item) {
        return item.naam === gekozenProductNaam;
    });

    if (!gekozenProduct) {
        productFout.textContent = "Dit product is niet gevonden in de menukaart";
        return;
    }

    const bestaandProduct = winkelwagen.find(function (item) {
        return item.naam === gekozenProductNaam;
    });

    if (bestaandProduct) {
        bestaandProduct.aantal += gekozenAantal;
    } else {
        winkelwagen.push({
            naam: gekozenProductNaam,
            aantal: gekozenAantal
        });
    }

    slaWinkelwagenOp();
    toonWinkelwagen();
});

controleerBtn.addEventListener("click", () => {

    if (winkelwagenTotaal === 0) {
        productFout.textContent = "Voeg eerst een product toe";
        return; // test eerst als het een lege winkelwagen is
    }

    // Valideer ingevulde gegevens
    if (!valideerVelden(velden)) {
        return;
    }

    toonControleOverzicht();
});

bestelFormulier.addEventListener("submit", (event) => {

    event.preventDefault(); // voorkomen dat de pagina refeshed

    if (winkelwagenTotaal === 0) {
        productFout.textContent = "Voeg eerst een product toe";
        return;
    }

    // Valideer ingevulde gegevens
    if (!valideerVelden(velden)) {
        return;
    }

    bestelBevestiging.textContent = "Bedankt voor je bestelling!";

    bestelFormulier.reset(); // Reset het formulier naar beginstaat toen de pagina was geladen
    winkelwagen = [];
    slaWinkelwagenOp();
    toonWinkelwagen();
});


// --OVERIG--
async function vulBestelpaginaMetWinkelwagen() {
    menuProducten = await haalMenuProductenOp();

    if (menuProducten === null) {
        return;
    }

    vulProductKeuzelijst(menuProducten);
    toonWinkelwagen();
}

vulBestelpaginaMetWinkelwagen();
