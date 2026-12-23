import { valideerInput } from "./validatie.js";
let menuProducten = [];
// Voorkomen dat automatisch geladen producten dubbel worden opgeslagen
// false:de klant voegt zelf de product toe
// met true Js.laadt automatisch vanuit sessionStorage de producten in
let winkelwagenWordtGeladen = false;

function berekenTotaal(prijs, aantal) {
    return prijs * aantal;
}

// Productgegevens ophalen uit de centrale JSON
async function haalMenuProductenOp() {
    const productFout = document.getElementById("product-fout");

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
            optie.textContent = item.naam + " - " + item.prijs.toLocaleString("nl-NL", { style: "currency", currency: "EUR" });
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

    const gekozenProduct = product.value;
    const gekozenAantal = Number(aantal.value);


    if (gekozenProduct === "") {
        alert("Kies eerst een product.");
        return;
    }

    if (!Number.isInteger(gekozenAantal) || gekozenAantal < 1) {
        alert("Kies een geldig heel aantal vanaf 1.");
        return;
    }

    const gekozenItem = menuProducten.find(function (item) {
        return item.naam === gekozenProduct;
    });

    if (!gekozenItem) {
        alert("Dit product is niet gevonden in de menukaart.");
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
        totaal.toLocaleString("nl-NL", { style: "currency", currency: "EUR" });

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
            "Totaal bestelling: " + winkelmandTotaal.toLocaleString("nl-NL", { style: "currency", currency: "EUR" });

    });
    regel.appendChild(verwijderBtn);

    winkelmandje.appendChild(regel); // voeg nieuwe regel-node toe als kind van de winkelmandje-node

    winkelmandTotaal = winkelmandTotaal + totaal;

    totaalBestelling.textContent =
        "Totaal bestelling: " + winkelmandTotaal.toLocaleString("nl-NL", { style: "currency", currency: "EUR" });
});


const velden = [
    "naam",
    "email",
    "telefoon",
    "adres",
    "postcode",
    "plaats"
];

// Voegt eventListener toe die per veldje validatie laat uitvoeren
function blurToevoegen(veldId) {
    const inputVeld = document.getElementById(veldId);
    inputVeld.addEventListener('blur', function () {
        valideerVeld(veldId);
    });
}

// Laat ingevulde gegevens valideren en laat resultaat op pagina printen
function valideerVeld(veldId) {
    const inputVeld = document.getElementById(veldId);
    const validatieResultaat = valideerInput(inputVeld);

    printFoutbericht(veldId, validatieResultaat);

    if (validatieResultaat === "") {
        return true;
    }
    return false;
}

// Print tekst op pagina onder juiste veldje
function printFoutbericht(veldId, resultaat) {
    const veld = document.getElementById(veldId);
    document.getElementById(veldId + "-fout").textContent = resultaat;
    
    if (resultaat === "") {
        veld.removeAttribute("aria-invalid");
        return;
    }
    veld.setAttribute("aria-invalid", "true");
}

// Getriggered door controle- en bestelknop, die per veldje validatie laten uitvoeren
function valideerKlantgegevens() {
    let allesGeldig = true;

    velden.forEach(function (veldId) {
        if (!valideerVeld(veldId)) {
            allesGeldig = false;
        }
    });
    return allesGeldig;
}

// Voegt voor elk veld een eventListener 'blur' toe wanneer de pagina laadt
velden.forEach(blurToevoegen);


const controleerBtn = document.getElementById("controleerBtn");
const controleOverzicht = document.getElementById("controleOverzicht");

controleerBtn.addEventListener("click", () => {

    if (winkelmandTotaal === 0) {
        alert("Voeg eerst een product toe aan je bestelling.");
        return; // test eerst als het een lege winkelwagen is
    }

    // Valideer ingevulde gegevens
    if (!valideerKlantgegevens()) {
        return;
    }

    const naam = document.getElementById("naam").value;
    const email = document.getElementById("email").value;
    const telefoon = document.getElementById("telefoon").value;
    const adres = document.getElementById("adres").value;
    const postcode = document.getElementById("postcode").value;
    const plaats = document.getElementById("plaats").value;
    const producten = winkelmandje.querySelectorAll("li");//alle <li>'s  uit winkelmaandje verzameld

    function productRegels(product) {
        const productRegel = document.createElement("p");
        productRegel.textContent =
            product.querySelector(".regelSpan").textContent;
        controleOverzicht.appendChild(productRegel);
    }

    // Controleoverzicht veilig opbouwen
    function appendControleOverzicht() {
        controleOverzicht.textContent = "";

        const titel = document.createElement("h3");
        titel.textContent = "👤 Controleer je gegevens";

        const naamE = document.createElement("p");
        naamE.textContent = `Naam: ${naam}`;

        const emailE = document.createElement("p");
        emailE.textContent = `E-mail: ${email}`;

        const telefoonE = document.createElement("p");
        telefoonE.textContent = `Telefoon: ${telefoon}`;

        const adresE = document.createElement("p");
        adresE.textContent = `Adres: ${adres}`;

        const postcodeE = document.createElement("p");
        postcodeE.textContent = `Postcode: ${postcode}`;

        const plaatsE = document.createElement("p");
        plaatsE.textContent = `Plaats: ${plaats}`;

        const bestellingE = document.createElement("h3");
        bestellingE.textContent = "🛒 Jouw bestelling";

        const totaalE = document.createElement("p");
        totaalE.textContent =
            "Totaal bestelling: " + winkelmandTotaal.toLocaleString("nl-NL", { style: "currency", currency: "EUR" });

        controleOverzicht.appendChild(titel);
        controleOverzicht.appendChild(naamE);
        controleOverzicht.appendChild(emailE);
        controleOverzicht.appendChild(telefoonE);
        controleOverzicht.appendChild(adresE);
        controleOverzicht.appendChild(postcodeE);
        controleOverzicht.appendChild(plaatsE);
        controleOverzicht.appendChild(bestellingE);

        producten.forEach(productRegels);

        controleOverzicht.appendChild(totaalE);
    }

    appendControleOverzicht();
});


const bestelFormulier = document.getElementById("bestelFormulier");

bestelFormulier.addEventListener("submit", (event) => {

    event.preventDefault(); // voorkomen dat de pagina refeshed

    if (winkelmandTotaal === 0) {
        alert("Voeg eerst een product toe aan je bestelling.");
        return;
    }

    // Valideer ingevulde gegevens
    if (!valideerKlantgegevens()) {
        return;
    }

    alert("☕ Bedankt voor je bestelling!");

    bestelFormulier.reset(); // verwijder de klantgegevens voor de volgende klant
    sessionStorage.removeItem("winkelwagen"); // winkelmandje leeghalen sessionStorage

    winkelmandje.textContent = ""; //leegt winkelwagen
    winkelmandTotaal = 0;
    totaalBestelling.textContent = "Totaal bestelling: " + winkelmandTotaal.toLocaleString("nl-NL", { style: "currency", currency: "EUR" }); //leegt totaal bestellingen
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
