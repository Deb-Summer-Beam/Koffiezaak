import { listenersToevoegen, valideerVelden } from "./validatie.js";
let menuProducten = [];
// Voorkomen dat automatisch geladen producten dubbel worden opgeslagen
// false:de klant voegt zelf de product toe
// met true Js.laadt automatisch vanuit sessionStorage de producten in
let winkelwagenWordtGeladen = false;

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
    voegOpgeslagenProductenToe();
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
const aantalFout = document.getElementById("aantal-fout");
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


toevoegenBtn.addEventListener("click", () => {
    productFout.textContent = "";
    aantalFout.textContent = "";
    bestelBevestiging.textContent = "";
    const gekozenProduct = product.value;
    const gekozenAantal = Number(aantal.value);


    if (gekozenProduct === "") {
        productFout.textContent = "Kies eerst een product";
        return;
    }

    if (!Number.isInteger(gekozenAantal) || gekozenAantal < 1) {
        aantalFout.textContent = "Kies een geldig aantal vanaf 1";
        return;
    }

    const gekozenItem = menuProducten.find(function (item) {
        return item.naam === gekozenProduct;
    });

    if (!gekozenItem) {
        productFout.textContent = "Dit product is niet gevonden in de menukaart";
        return;
    }

    // Handmatig toegevoegde producten opslaan
    if (!winkelwagenWordtGeladen) {
        const opgeslagenWinkelwagen = haalOpgeslagenWinkelwagenOp();

        const bestaandProduct = opgeslagenWinkelwagen.find(function (item) {
            return item.naam === gekozenProduct;
        });

        if (bestaandProduct) {
            bestaandProduct.aantal += gekozenAantal;
        } else {
            opgeslagenWinkelwagen.push({
                naam: gekozenProduct,
                aantal: gekozenAantal
            });
        }

        sessionStorage.setItem(
            "winkelwagen",
            JSON.stringify(opgeslagenWinkelwagen)
        );
    }

    const prijs = gekozenItem.prijs;
    const totaal = berekenTotaal(prijs, gekozenAantal);
    const regel = document.createElement("li");
    const regelSpan = document.createElement("span");

    regelSpan.textContent =
        gekozenAantal + " x " +
        gekozenProduct +
        " - " +
        formatteerPrijs(totaal);

    regelSpan.classList.add("regelSpan");

    regel.appendChild(regelSpan);

    const verwijderBtn = document.createElement("button");
    verwijderBtn.type = "button";

    verwijderBtn.textContent = "❌ Verwijderen";
    verwijderBtn.classList.add("verwijderBtn");

    verwijderBtn.addEventListener("click", () => {

        regel.remove();

        // Product verwijderen uit sessionStorage
        const opgeslagenWinkelwagen = haalOpgeslagenWinkelwagenOp();

        const bestaandProduct = opgeslagenWinkelwagen.find(function (item) {
            return item.naam === gekozenProduct;
        });

        if (bestaandProduct) {
            bestaandProduct.aantal -= gekozenAantal;
        }

        const bijgewerkteWinkelwagen = opgeslagenWinkelwagen.filter(function (item) {
            return item.aantal > 0;
        });

        sessionStorage.setItem(
            "winkelwagen",
            JSON.stringify(bijgewerkteWinkelwagen)
        );
        winkelmandTotaal = winkelmandTotaal - totaal;

        totaalBestelling.textContent =
            "Totaal bestelling: " + formatteerPrijs(winkelmandTotaal);

    });
    regel.appendChild(verwijderBtn);

    winkelmandje.appendChild(regel); // voeg nieuwe regel-node toe als kind van de winkelmandje-node

    winkelmandTotaal = winkelmandTotaal + totaal;

    totaalBestelling.textContent =
        "Totaal bestelling: " + formatteerPrijs(winkelmandTotaal);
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
    voegRegelToe("p", product.querySelector(".regelSpan").textContent);
}

// Controleoverzicht opbouwen
function toonControleOverzicht() {
    const naam = document.getElementById("naam").value;
    const email = document.getElementById("email").value;
    const telefoon = document.getElementById("telefoon").value;
    const adres = document.getElementById("adres").value;
    const postcode = document.getElementById("postcode").value;
    const plaats = document.getElementById("plaats").value;
    const producten = winkelmandje.querySelectorAll("li"); // alle <li>'s  uit winkelmaandje verzameld
    controleOverzicht.textContent = "";

    voegRegelToe("h3", "Controleer je gegevens");
    voegRegelToe("p", `Naam: ${naam}`);
    voegRegelToe("p", `E-mail: ${email}`);
    voegRegelToe("p", `Telefoon: ${telefoon}`);
    voegRegelToe("p", `Adres: ${adres}`);
    voegRegelToe("p", `Postcode: ${postcode}`);
    voegRegelToe("p", `Plaats: ${plaats}`);
    voegRegelToe("h3", "Jouw bestelling");

    producten.forEach(voegProductRegelToe);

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
    sessionStorage.removeItem("winkelwagen"); // winkelmandje leeghalen sessionStorage

    winkelmandje.textContent = ""; //leegt winkelwagen
    winkelmandTotaal = 0;
    totaalBestelling.textContent = "Totaal bestelling: " + formatteerPrijs(winkelmandTotaal); //leegt totaal bestellingen
    controleOverzicht.textContent = ""; //controleoverzicht leegmaken
});


// sessionStorage item 'winkelwagen' toevoegen aan bestelling
function voegOpgeslagenProductenToe() {
    const opgeslagenWinkelwagen = haalOpgeslagenWinkelwagenOp();

    winkelwagenWordtGeladen = true;

    opgeslagenWinkelwagen.forEach(function (item) {
        const gevondenProduct = menuProducten.find(function (menuItem) {
            return menuItem.naam === item.naam;
        });

        if (!gevondenProduct) {
            console.warn("Product niet gevonden:", item.naam);
            return;
        }

        product.value = gevondenProduct.naam;
        aantal.value = item.aantal;

        toevoegenBtn.click();
    });

    winkelwagenWordtGeladen = false;
}
