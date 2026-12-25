import { listenersToevoegen, valideerVelden } from "./validatie.js";
let menuProducten = [];
let winkelwagen = haalOpgeslagenWinkelwagenOp();

function berekenTotaal(prijs, aantal) {
    return prijs * aantal;
}

function formatteerPrijs(bedrag) {
    return bedrag.toLocaleString("nl-NL", { style: "currency", currency: "EUR" });
}

// Productgegevens ophalen uit de centrale JSON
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

async function vulBestelpaginaMetWinkelwagen() {
    menuProducten = await haalMenuProductenOp();

    if (menuProducten === null) {
        return;
    }

    vulProductKeuzelijst(menuProducten);
    toonWinkelmandje();
}

vulBestelpaginaMetWinkelwagen();


// Opgeslagen winkelwagen ophalen
function haalOpgeslagenWinkelwagenOp() {
    const winkelwagen = JSON.parse(
        sessionStorage.getItem("winkelwagen") || "[]"
    );
    return winkelwagen;
}


const product = document.getElementById("product");
const aantal = document.getElementById("aantal");
const productFout = document.getElementById("product-fout");
const bestelBevestiging = document.getElementById("bestelbevestiging");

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

        product.appendChild(optie);

    });
}


const toevoegenBtn = document.getElementById("toevoegenBtn");
const winkelmandje = document.getElementById("winkelmandje");
const totaalBestelling = document.getElementById("totaalBestelling");

let winkelmandTotaal = 0;

function toonWinkelmandje() {
    winkelmandTotaal = 0;
    winkelmandje.textContent = "";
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
        winkelmandTotaal += regelTotaal;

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
        winkelmandje.appendChild(regel);
    });
    totaalBestelling.textContent = `Totaal bestelling: ${formatteerPrijs(winkelmandTotaal)}`;
}

function verwijderProduct(naam) {
    // Filter items weg die overeenkomen met de naam van het verwijderde product
    winkelwagen = winkelwagen.filter(function (itemInWinkelwagen) {
        return itemInWinkelwagen.naam !== naam;
    });
    slaWinkelwagenOp();
    toonWinkelmandje();
}

function slaWinkelwagenOp() {
    sessionStorage.setItem("winkelwagen", JSON.stringify(winkelwagen));
}

toevoegenBtn.addEventListener("click", () => {
    bestelBevestiging.textContent = "";

    if (!valideerVelden(["aantal", "product"])) {
        return;
    }

    const gekozenProduct = product.value;
    const gekozenAantal = Number(aantal.value);
    const gekozenItem = menuProducten.find(function (item) {
        return item.naam === gekozenProduct;
    });

    if (!gekozenItem) {
        productFout.textContent = "Dit product is niet gevonden in de menukaart";
        return;
    }

    const bestaandProduct = winkelwagen.find(function (item) {
        return item.naam === gekozenProduct;
    });

    if (bestaandProduct) {
        bestaandProduct.aantal += gekozenAantal;
    } else {
        winkelwagen.push({
            naam: gekozenProduct,
            aantal: gekozenAantal
        });
    }

    slaWinkelwagenOp();
    toonWinkelmandje();
});


const velden = [
    "naam",
    "email",
    "telefoon",
    "adres",
    "postcode",
    "plaats"
];

// Voegt voor elk veld een eventListener 'blur' toe wanneer de pagina laadt
velden.forEach(listenersToevoegen);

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

    voegRegelToe("p", "Totaal bestelling: " + formatteerPrijs(winkelmandTotaal));
}

const controleerBtn = document.getElementById("controleerBtn");
const controleOverzicht = document.getElementById("controleOverzicht");

controleerBtn.addEventListener("click", () => {

    if (winkelmandTotaal === 0) {
        productFout.textContent = "Voeg eerst een product toe";
        return; // test eerst als het een lege winkelwagen is
    }

    // Valideer ingevulde gegevens
    if (!valideerVelden(velden)) {
        return;
    }

    toonControleOverzicht();
});


const bestelFormulier = document.getElementById("bestelFormulier");

bestelFormulier.addEventListener("submit", (event) => {

    event.preventDefault(); // voorkomen dat de pagina refeshed

    if (winkelmandTotaal === 0) {
        productFout.textContent = "Voeg eerst een product toe";
        return;
    }

    // Valideer ingevulde gegevens
    if (!valideerVelden(velden)) {
        return;
    }

    bestelBevestiging.textContent = "Bedankt voor je bestelling!";

    bestelFormulier.reset(); // verwijder de klantgegevens voor de volgende klant
    winkelwagen = [];
    slaWinkelwagenOp();
    toonWinkelmandje();
});