
function berekenTotaal(prijs, aantal) {
    return prijs * aantal;
}

const product = document.getElementById("product");
const aantal = document.getElementById("aantal");

const toevoegenBtn = document.getElementById("toevoegenBtn");
const winkelmandje = document.getElementById("winkelmandje");
const totaalBestelling = document.getElementById("totaalBestelling");

let winkelmandTotaal = 0;

//volledig inhoud van de winkelwagen
let winkelwagen =[];

//winkelwagen bewaren in sessionStorage
function bewaarWinkelwagen(){
    sessionStorage.setItem("winkelwagen", JSON.stringify(winkelwagen));
}

//opgeslagen winkelwagen herstellen
function herstelWinkelwagen(){
    const opgeslagenWinkelwagen =
    sessionStorage.getItem("winkelwagen");

    if(!opgeslagenWinkelwagen) {
        return;
    }

    try {
        const opgeslagenRegels =
        JSON.parse(opgeslagenWinkelwagen);

        if(!Array.isArray(opgeslagenRegels)) {
            throw new Error("Ongeldige opgeslagen winkelwagen");
        }

        for (const regel of opgeslagenRegels) {
            if (
                regel &&
                typeof regel.naam === "string" &&
                Number.isInteger(regel.aantal) &&
                regel.aantal >= 1
            ) {
                voegProductToe(regel.naam, regel.aantal, false);
            }
        }
        bewaarWinkelwagen();

    } catch (error) {
        console.error("Winkelwagen herstellen mislukt", error);

    }
}

//centrale producten uit JSON
let menuProducten = [];

const productFout= document.getElementById("product-fout");

function vulProductKeuzeLijst(){
    product.textContent = "";

    const standaardOptie = document.createElement("option");
    standaardOptie.value = "";
    standaardOptie.textContent = "Kies een product";

    product.appendChild(standaardOptie);

    const categorieen = [...new Set(
    menuProducten.map(product => product.categorie)
    )];
    for (const categorie of categorieen) {
        const groep = document.createElement("optgroup");
        groep.label = categorie;

        const productenPerCategorie = menuProducten.filter(//alleen de producten waar het true is worden opogenomen in de nieuwe array
            product => product.categorie === categorie);

    for (const menuProduct of productenPerCategorie){
        const optie = document.createElement("option");

        optie.value = menuProduct.naam;
        optie.textContent = menuProduct.naam + " - €" + menuProduct.prijs.toFixed(2);
        groep.appendChild(optie);
    }
        product.appendChild(groep);
    }
}
//productgegevens ophalen uit JSON
async function laadMenuProducten() {
    try {
        const response = await fetch("json/menu-groep.json");

        if (!response.ok) {
            throw new Error ("Productgegevens konden niet worden geladen.");
        }
         menuProducten = await response.json();//zet de JSON om naar js.-gegevens
         vulProductKeuzeLijst();
         console.log(menuProducten);

         herstelWinkelwagen();

         const opgeslagenProduct = sessionStorage.getItem("gekozenProduct");
         console.log(opgeslagenProduct);

        if (opgeslagenProduct) {
            const toegevoegd = voegProductToe(opgeslagenProduct, 1);

            if (toegevoegd) {
                sessionStorage.removeItem("gekozenProduct");
            }
         }   
    }catch (error) {
    productFout.textContent = "De producten konden niet worden geladen.";
    console.error(error);
    }
}

laadMenuProducten();

function voegProductToe(gekozenProduct, gekozenAantal, opslaan = true) {

    if (gekozenProduct === "") {
    alert("Kies eerst een product.");
    return false;
    }
    if (!Number.isInteger(gekozenAantal) || gekozenAantal < 1) {
    alert("Kies een geldig heel aantal vanaf 1.");
    return false;
    }
    const gevondenProduct = menuProducten.find(
        menuProduct => menuProduct.naam === gekozenProduct
    );

    if (!gevondenProduct) {
        productFout.textContent = "Het gekozen product is niet gevonden.";
        return false;
    }
    productFout.textContent = "";
    const prijs = gevondenProduct.prijs;
    const winkelwagenRegel = {
        naam: gekozenProduct,
        aantal: gekozenAantal
    };

    let totaal = berekenTotaal(prijs, gekozenAantal);

    const regel = document.createElement("li");
    const regelSpan = document.createElement('span');
    regel.appendChild(regelSpan);

    regelSpan.textContent =
        gekozenAantal + " x " +
        gekozenProduct +
        " - €" +
        totaal.toFixed(2);

    regelSpan.classList.add('regelSpan');
    // Invoerveld om het aantal in de winkelwagen aan te passen
    const aantalInput = document.createElement("input");
    aantalInput.type = "number";
    aantalInput.min = "1";
    aantalInput.step = "1";
    aantalInput.value = gekozenAantal;
    aantalInput.classList.add("winkelmandAantal");
    aantalInput.setAttribute("aria-label", "Aantal " + gekozenProduct);

    regel.appendChild(aantalInput);
    aantalInput.addEventListener("change", () => {
    const nieuwAantal = Number(aantalInput.value);

    if (!Number.isInteger(nieuwAantal) || nieuwAantal < 1) {
        alert("Kies een geldig heel aantal vanaf 1.");
        aantalInput.value = totaal / prijs;
        return;
    }

    const nieuwTotaal = berekenTotaal(prijs, nieuwAantal);

    winkelmandTotaal = winkelmandTotaal - totaal + nieuwTotaal;
    totaal = nieuwTotaal;

    winkelwagenRegel.aantal = nieuwAantal;
    bewaarWinkelwagen();

    regelSpan.textContent =
        nieuwAantal + " x " + gekozenProduct +
        " - €" + totaal.toFixed(2);

    totaalBestelling.textContent =
        "Totaal bestelling: €" + winkelmandTotaal.toFixed(2);

    controleOverzicht.textContent = "";
  
});

    const verwijderBtn = document.createElement("button");
    verwijderBtn.type = "button";

    verwijderBtn.textContent = "❌ Verwijderen";
    verwijderBtn.classList.add("verwijderBtn");

    verwijderBtn.addEventListener("click", () => {

    regel.remove();
    winkelmandTotaal = winkelmandTotaal - totaal;

    winkelwagen = winkelwagen.filter(
        item => item !== winkelwagenRegel
    );

    bewaarWinkelwagen();

    totaalBestelling.textContent =
        "Totaal bestelling: €" + winkelmandTotaal.toFixed(2);

    controleOverzicht.textContent = "";

});
    regel.appendChild(verwijderBtn);


    winkelmandje.appendChild(regel);//voeg nieuwe regel-node toe als kind van de winkelmandje-node

    winkelmandTotaal = winkelmandTotaal + totaal;

    totaalBestelling.textContent =
        "Totaal bestelling: €" + winkelmandTotaal.toFixed(2);

        winkelwagen.push(winkelwagenRegel);

        if (opslaan) {
        bewaarWinkelwagen();
        }

        return true;
}
toevoegenBtn.addEventListener("click", () => {
    const gekozenProduct = product.value;
    const gekozenAantal = Number(aantal.value);

    voegProductToe(gekozenProduct, gekozenAantal);
});

const controleerBtn = document.getElementById("controleerBtn");
const controleOverzicht = document.getElementById("controleOverzicht");

// Postcodefoutmelding wissen zodra de postcode geldig is
const postcodeInput = document.getElementById("postcode");
const postcodeFoutmelding = document.getElementById("postcode-fout");
const postcodeRegex = /^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/;

postcodeInput.addEventListener("input", () => {
    if (postcodeRegex.test(postcodeInput.value.trim())) {
        postcodeFoutmelding.textContent = "";
        postcodeInput.removeAttribute("aria-invalid");
    }
});

controleerBtn.addEventListener("click", () => {

    if (winkelmandTotaal === 0) {
    alert("Voeg eerst een product toe aan je bestelling.");
    return;//test eerst als het een lege winkelwagen is
    }


    const naam = document.getElementById("naam").value;
    const email = document.getElementById("email").value;
    const telefoon = document.getElementById("telefoon").value;
    const adres = document.getElementById("adres").value;

    const adresPatroon = /^(?=.{5,}$)(?=.*[a-zA-ZÀ-ÿ]{3,})(?=.*\d)[a-zA-ZÀ-ÿ0-9\s.'-]+$/;

    if (!adresPatroon.test(adres.trim())) {
    alert("Vul een geldig adres in, bijvoorbeeld Kerkstraat 12.");
    return;
}
    const postcode = document.getElementById("postcode").value;
    const plaats = document.getElementById("plaats").value;
    const plaatsPatroon = /^[a-zA-ZÀ-ÿ]{2,}(?:[\s'-]+[a-zA-ZÀ-ÿ]{2,})*$/;

    if (!plaatsPatroon.test(plaats.trim())) {
    alert("Vul een geldige plaatsnaam in, bijvoorbeeld Breda of Den Haag.");
    return;
}
    const telefoonVeld = document.getElementById("telefoon");
    const telefoonFout = document.getElementById("telefoon-fout");

    telefoonFout.textContent = "";
    telefoonVeld.removeAttribute("aria-invalid");

    if (telefoon.trim() === "") {
    telefoonFout.textContent = "Vul je telefoonnummer in.";
    telefoonVeld.setAttribute("aria-invalid", "true");
    telefoonVeld.focus();
    return;
}

    // Controleer of het telefoonnummer geldige tekens bevat
    if (!/^[0-9+\s()-]+$/.test(telefoon.trim())) {
    telefoonFout.textContent =
        "Gebruik alleen cijfers en toegestane telefoontekens.";
    telefoonVeld.setAttribute("aria-invalid", "true");
    telefoonVeld.focus();
    return;
}

    // Controleer of het telefoonnummer voldoende cijfers bevat
    const telefoonCijfers = telefoon.replace(/\D/g, "");

    if (telefoonCijfers.length < 10 || telefoonCijfers.length > 15) {
    telefoonFout.textContent =
        "Vul een telefoonnummer in met minimaal 10 tot 15 cijfers.";
    telefoonVeld.setAttribute("aria-invalid", "true");
    telefoonVeld.focus();
    return;
}
    // Controleer of de naam minimaal 2 tekens bevat
    const naamVeld = document.getElementById("naam");
    const naamFout = document.getElementById("naam-fout");

    // Verwijder een eventuele vorige foutmelding
    naamFout.textContent = "";
    naamVeld.removeAttribute("aria-invalid");

    if (naam.trim().length < 2) {
    naamFout.textContent = "Vul een naam in met minimaal 2 tekens.";
    naamVeld.setAttribute("aria-invalid", "true");
    naamVeld.focus();
    return;
}
    // Controleer of het e-mailadres geldig is
    const emailVeld = document.getElementById("email");
    const emailFout = document.getElementById("email-fout");

    // Verwijder een eventuele vorige foutmelding
    emailFout.textContent = "";
    emailVeld.removeAttribute("aria-invalid");

    if (!emailVeld.validity.valid) {
    emailFout.textContent = "Vul een geldig e-mailadres in.";
    emailVeld.setAttribute("aria-invalid", "true");
    emailVeld.focus();
    return;
}
    // Controleer het Nederlandse postcodeformaat
    const postcodePatroon = /^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/;// mag geen 0 zijn, daarna 3 cijfers volgen, mag een spatie bevatten, mag hoofdletters of kleine letters bevatten en 2 letters bevatten

    const postcodeVeld = document.getElementById("postcode");
    const postcodeFout = document.getElementById("postcode-fout");

    // Verwijder de vorige foutmelding
    postcodeFout.textContent = "";
    postcodeVeld.removeAttribute("aria-invalid");

    if (!postcodePatroon.test(postcode.trim())) {
    postcodeFout.textContent =
        "Vul een geldige postcode in, bijvoorbeeld 4811AB.";

    postcodeVeld.setAttribute("aria-invalid", "true");
    postcodeVeld.focus();
    return;

}

   if (
    naam.trim() === "" ||
    email.trim() === "" ||
    telefoon.trim() === "" ||
    adres.trim() === "" ||
    postcode.trim() === "" ||
    plaats.trim() === ""
) {


    alert("Vul eerst alle klantgegevens in.");
    return;//alert geven als een van de gegevens ontbreekt
}

    const producten = winkelmandje.querySelectorAll("li");//alle <li>'s  uit winkelmaandje verzameld

    function productRegels(product) {
        const productRegel = document.createElement('p');
        productRegel.textContent = product.querySelector('.regelSpan').textContent;
        controleOverzicht.appendChild(productRegel);
    }

    // Creëer alle elementen en geef ze met textContent text
    function appendControleOverzicht() {
        controleOverzicht.textContent = "";

        const titel = document.createElement('h3');
        titel.textContent = 'Controleer je gegevens';

        const naamE = document.createElement('p');
        naamE.textContent = `Naam: ${naam} `;

        const emailE = document.createElement('p');
        emailE.textContent = `E-mail: ${email} `;

        const telefoonE = document.createElement('p');
        telefoonE.textContent = `Telefoon: ${telefoon} `;

        const adresE = document.createElement('p');
        adresE.textContent = `Adres: ${adres} `;

        const postcodeE = document.createElement('p');
        postcodeE.textContent = `Postcode: ${postcode} `;

        const plaatsE = document.createElement('p');
        plaatsE.textContent = `Plaats: ${plaats} `;

        const bestellingE = document.createElement('h3');
        bestellingE.textContent = 'Jouw bestelling';

        const totaalE = document.createElement('p');
        totaalE.textContent = `Totaal bestelling: €${winkelmandTotaal.toFixed(2)}`;

        // Voeg alle gecreëerde elementen toe aan #controleOverzicht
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
//hier voorkomen we dat bj het submitten de pagina opnieuw laadt
const bestelFormulier = document.getElementById("bestelFormulier");

bestelFormulier.addEventListener("submit", (event) => {

    event.preventDefault();//deze voorkomt dat de pagina opnieuw verzend of herlaadt
                            // hier neemt javascript over

    if (winkelmandTotaal === 0) {
        alert("Voeg eerst een product toe aan je bestelling.");
        return;//als de winkelwagen nog 0 is,de functie stopt hier
    }



    const naam = document.getElementById("naam").value;
const email = document.getElementById("email").value;
const telefoon = document.getElementById("telefoon").value;
const adres = document.getElementById("adres").value;
const postcode = document.getElementById("postcode").value;
const plaats = document.getElementById("plaats").value;

const adresPatroon = /^(?=.{5,}$)(?=.*[a-zA-ZÀ-ÿ]{3,})(?=.*\d)[a-zA-ZÀ-ÿ0-9\s.'-]+$/;

if (!adresPatroon.test(adres.trim())) {
    alert("Vul een geldig adres in, bijvoorbeeld Kerkstraat 12.");
    return;
}

    const postcodePatroon = /^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/;

if (!postcodePatroon.test(postcode.trim())) {
    alert("Vul een geldige postcode in, bijvoorbeeld 4811AB.");
    return;
}

const telefoonCijfers = telefoon.replace(/\D/g, "");//haalt alle tekens weg die geen cijfers zijn

if (
    !/^[0-9+\s()-]+$/.test(telefoon.trim()) ||
    telefoonCijfers.length < 10 ||
    telefoonCijfers.length > 15
) {
    alert("Vul een geldig telefoonnummer in met 10 tot 15 cijfers.");
    return;
}

if (naam.trim().length < 2) {
    alert("Vul een naam in met minimaal 2 tekens.");
    return;
}

const plaatsPatroon = /^[a-zA-ZÀ-ÿ]{2,}(?:[\s'-]+[a-zA-ZÀ-ÿ]{2,})*$/;

if (!plaatsPatroon.test(plaats.trim())) {
    alert("Vul een geldige plaatsnaam in, bijvoorbeeld Breda of Den Haag.");
    return;
}

if (
    naam.trim() === "" ||
    email.trim() === "" ||
    telefoon.trim() === "" ||
    adres.trim() === "" ||
    postcode.trim() === "" ||
    plaats.trim() === ""
) {
    alert("Vul eerst alle klantgegevens in.");
    return;
}

    alert("☕ Bedankt voor je bestelling!");//anders krijgt dit


    bestelFormulier.reset();// verwijder de klantgegevens voor de volgende klant

    winkelmandje.textContent = "";//leegt winkelwagen
    winkelmandTotaal = 0;
    winkelwagen = [];
    sessionStorage.removeItem("winkelwagen");
    sessionStorage.removeItem("gekozenProduct");
    totaalBestelling.textContent = "Totaal bestelling: €0.00";//leegt totaal bestellingen
    controleOverzicht.textContent = "";//controleoverzicht leegmaken




});