// Typewriter effect
const words = [
    "CozyBrew",
    "Warm, Cozy, Sustainable",
    "Bedankt voor je bezoek"
];

const textElement = document.getElementById("text");

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingSpeed = 100;
const deletingSpeed = 25;
const pauseAfterTyping = 1500;
const pauseAfterDeleting = 500;

function typeWriter() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
        charIndex++;
        textElement.textContent = currentWord.substring(0, charIndex);

        if (charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeWriter, pauseAfterTyping);
            return;
        }

        setTimeout(typeWriter, typingSpeed);

    } else {
        charIndex--;
        textElement.textContent = currentWord.substring(0, charIndex);

        if (charIndex === 0) {
            isDeleting = false;

            wordIndex++;
            if (wordIndex === words.length) {
                wordIndex = 0;
            }

            setTimeout(typeWriter, pauseAfterDeleting);
            return;
        }

        setTimeout(typeWriter, deletingSpeed);
    }
}

if (textElement) {
    typeWriter();
}
//issue #56 - Productgegevens ophalen uit JSON
function bewaarProductInWinkelwagen(product) {
    const winkelwagen = JSON.parse(
        sessionStorage.getItem("winkelwagen") || "[]"
    );

    const bestaandProduct = winkelwagen.find(function (item) {
        return item.naam === product.naam;
    });

    if (bestaandProduct) {
        bestaandProduct.aantal += 1;
    } else {
        winkelwagen.push({
            naam: product.naam,
            aantal: 1
        });
    }

    sessionStorage.setItem(
        "winkelwagen",
        JSON.stringify(winkelwagen)
    );

    console.log("Winkelwagen opgeslagen:", winkelwagen);
}
// Functie om productkaart te maken
function maakProductKaart(product) {
    const kaart = document.createElement("article");
    kaart.className = "kaart";
    kaart.dataset.categorie = product.categorie;

    const heeftFoto = typeof product.afbeelding === "string" && product.afbeelding.trim() !== "";

    if (!heeftFoto) {
        console.warn(product.naam + " heeft geen afbeelding");
    }
    else {

        const foto = document.createElement("img");
        foto.className = "product-foto";
        foto.src = "../images/Producten/" + product.afbeelding;
        foto.alt = "Foto van " + product.naam;
        kaart.appendChild(foto);
    }

    const titel = document.createElement("h2");
    titel.textContent = product.naam;
    kaart.appendChild(titel);

    const heeftOmschrijving = typeof product.omschrijving === "string" && product.omschrijving.trim() !== "";

    if (!heeftOmschrijving) {
        console.warn(product.naam + " heeft geen omschrijving");
    }
    else {
        const omschrijving = document.createElement("p");
        omschrijving.textContent = product.omschrijving;
        kaart.appendChild(omschrijving);
    }

    const heeftPrijs = typeof product.prijs === "number";

    const prijs = document.createElement("p");
    prijs.className = "prijs";
    if (heeftPrijs) {
        prijs.textContent = product.prijs.toLocaleString("nl-NL", { style: "currency", currency: "EUR" });

    } else {
        console.warn(product.naam + " heeft geen geldige prijs");
        prijs.textContent = "Prijs niet beschikbaar";
    }

    kaart.appendChild(prijs);

    const knop = document.createElement("button");
    knop.type = "button";
    knop.className = "winkelwagen-knop";


    if (!heeftPrijs) {
        knop.disabled = true;
        knop.textContent = "Dit product is momenteel niet beschikbaar";
    }
    else {
        knop.textContent = "In winkelwagen";
    }



    knop.addEventListener("click", function () {
        bewaarProductInWinkelwagen(product);

        alert(product.naam + " is toegevoegd aan je winkelwagen!");
    });

    kaart.appendChild(knop);

    return kaart;
}

async function laadProducten() {
    const productenOverzicht = document.querySelector(".productenoverzicht");
    const menuStatus = document.querySelector("#menuStatus");

    if (!productenOverzicht || !menuStatus) {
        return;
    }

    menuStatus.textContent = "Menu laden...";

    try {
        const response = await fetch("json/menu-groep.json");

        if (!response.ok) {
            throw new Error("Menu laden mislukt: " + response.status);
        }

        const producten = await response.json();

        const toonProducten = producten.filter(function (product) {
            const heeftNaam = typeof product.naam === "string" && product.naam.trim() !== "";

            if (!heeftNaam) {
                console.warn("Product zonder naam gevonden:", product);
            }

            return heeftNaam;
        });

        const categorieen = [
            "Koffie",
            "Thee",
            "Dranken",
            "Gebak",
            "Andere dranken"
        ];

        const toonOverigeProducten = toonProducten.filter(function (product) {
            const hoortBijOverig = !categorieen.includes(product.categorie);

            if (hoortBijOverig) {
                console.warn("Product buiten de gedefinieerde categorieën gevonden:", product);
            }

            return hoortBijOverig;
        });


        categorieen.forEach(function (categorie) {
            const kader = document.createElement("section");
            kader.className = "categorie-kader";

            const titel = document.createElement("h2");
            titel.textContent = categorie;
            kader.appendChild(titel);

            const productGrid = document.createElement("div");
            productGrid.className = "categorie-producten";

            toonProducten
                .filter(function (product) {
                    return product.categorie === categorie;
                })
                .forEach(function (product) {
                    productGrid.appendChild(maakProductKaart(product));
                });

            kader.appendChild(productGrid);
            productenOverzicht.appendChild(kader);
        });

        if (toonOverigeProducten.length > 0) {
            const overigeKader = document.createElement("section");
            overigeKader.className = "categorie-kader";

            const overigeTitel = document.createElement("h2");
            overigeTitel.textContent = "Overige producten";
            overigeKader.appendChild(overigeTitel);

            const overigeProductGrid = document.createElement("div");
            overigeProductGrid.className = "categorie-producten";

            toonOverigeProducten.forEach(function (product) {
                overigeProductGrid.appendChild(maakProductKaart(product));
            });

            overigeKader.appendChild(overigeProductGrid);
            productenOverzicht.appendChild(overigeKader);
        }
        
        menuStatus.textContent = toonProducten.length + " producten geladen";

    } catch (error) {
        console.error(error);
        menuStatus.textContent = "Het menu kon niet worden geladen.";
    }
}



laadProducten();

// Darkmode 

const darkKnop = document.querySelector("#dark-knop");

if (darkKnop) {
    darkKnop.addEventListener("click", toggleDarkmode);
}

function toggleDarkmode() {
    document.documentElement.classList.toggle("donker");

    if (document.documentElement.classList.contains("donker")) {
        localStorage.setItem("darkmodeValue", "on");
    } else {
        localStorage.setItem("darkmodeValue", "off");
    }
}
function localStorageCheckDarkmode() {
    if (localStorage.getItem("darkmodeValue") == "on") {
        document.documentElement.classList.add("donker");
    }
}

localStorageCheckDarkmode();

// Accessibility functionaliteit

const accessibilityKnop = document.querySelector('#accessibility-knop');

if (accessibilityKnop) {
    accessibilityKnop.addEventListener('click', toggleAccessibility);
}

// Toggle functionaliteit voor de accesibility knop
function toggleAccessibility() {
    document.documentElement.classList.toggle('accessibility');

    if (document.documentElement.classList.contains('accessibility')) {
        localStorage.setItem('accessibilityValue', 'on');
    } else {
        localStorage.setItem('accessibilityValue', 'off');
    }
}

function localStorageCheckAccessibility() {
    if (localStorage.getItem('accessibilityValue') == "on") {
        document.documentElement.classList.add('accessibility');
    }
}

localStorageCheckAccessibility();

// Openingsuren functie
const uur = new Date().getHours();
const dagNaam = new Date().toLocaleDateString('nl-NL', { weekday: 'long' });
const datum = new Date().toLocaleDateString('nl-NL');
const dagNummer = new Date().getDate();
const maandNummer = new Date().getMonth() + 1; //Maanden tellen vanaf 0, dus +1


// Open of gesloten melding met openingstijden. 
let openGesloten;
if (dagNummer === 1 && maandNummer === 1) {
    openGesloten = "Gesloten";
} else if (dagNummer === 25 && maandNummer === 12) {
    openGesloten = "Gesloten";
} else if (dagNummer === 26 && maandNummer === 12) {
    openGesloten = "Gesloten";
} else if (dagNaam === "maandag") {
    openGesloten = "Vandaag zijn we open van\n12:00 tot 18:00.";
} else if (dagNaam === "dinsdag") {
    openGesloten = "Vandaag zijn we open van\n12:00 tot 18:00.";
} else if (dagNaam === "woensdag") {
    openGesloten = "Vandaag zijn we open van\n12:00 tot 18:00.";
} else if (dagNaam === "donderdag") {
    openGesloten = "Vandaag zijn we open van\n12:00 tot 21:00.";
} else if (dagNaam === "vrijdag") {
    openGesloten = "Vandaag zijn we open van\n12:00 tot 18:00.";
} else if (dagNaam === "zaterdag") {
    openGesloten = "Vandaag zijn we open van\n09:00 tot 16:00.";
} else if (dagNaam === "zondag") {
    openGesloten = "Vandaag zijn we open van\n10:00 tot 16:00.";
} else {
    openGesloten = "Er is iets misgegaan bij het berekenen van de dag.";
}
console.log(openGesloten);
document.getElementById("openGesloten").textContent = openGesloten;

// Contactformulier functionaliteit
const contactSubmitForm = document.querySelector('#contact-form');

if (contactSubmitForm) {
    contactSubmitForm.addEventListener('submit', submitButton);
}


function submitButton(event) {
    event.preventDefault();
    contactSubmitForm.reset();
    document.querySelector('#contact-form-status').textContent = "Bericht is succesvol verzonden";
}
// =========================================
// COZY BREW - BEWEGENDE KOFFIE-BANNER
// Issue #55
// =========================================

const koffieFoto = document.querySelector(".koffie-foto");

const koffieAfbeeldingen = [
    "../images/cozybrew-coffeetruck.png",
    "../images/cozybrewcoffeebag.png",
    "../images/cozycupcakes.png"
];

let huidigeKoffieFoto = 0;

function wisselKoffieFoto() {
    koffieFoto.classList.add("vervagen");

    setTimeout(() => {
        huidigeKoffieFoto++;

        if (huidigeKoffieFoto >= koffieAfbeeldingen.length) {
            huidigeKoffieFoto = 0;
        }

        koffieFoto.src = koffieAfbeeldingen[huidigeKoffieFoto];

        koffieFoto.classList.remove("vervagen");
    }, 600);
}

if (koffieFoto) {
    setInterval(wisselKoffieFoto, 5000);
}

