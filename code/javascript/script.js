// --MENU--
const menuStatus = document.querySelector("#menuStatus");

// Producten toevoegen aan winkelwagen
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

}

// Productkaarten aanmaken per product doorgegeven vanuit laadProducten()
function maakProductKaart(product) {
    const kaart = document.createElement("article");
    kaart.className = "kaart";

    const heeftFoto = typeof product.afbeelding === "string" && product.afbeelding.trim() !== "";

    if (!heeftFoto) {
        console.warn(product.naam + " heeft geen afbeelding");
    } else {
        const foto = document.createElement("img");
        foto.className = "product-foto";
        foto.loading = "lazy";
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
    } else {
        const omschrijving = document.createElement("p");
        omschrijving.textContent = product.omschrijving;
        kaart.appendChild(omschrijving);
    }

    const heeftPrijs = typeof product.prijs === "number";
    const knop = document.createElement("button");
    knop.type = "button";
    knop.className = "winkelwagen-knop";

    const prijs = document.createElement("p");
    prijs.className = "prijs";

    if (heeftPrijs) {
        prijs.textContent = product.prijs.toLocaleString("nl-NL", { style: "currency", currency: "EUR" });
        knop.textContent = "In winkelwagen";
    } else {
        console.warn(product.naam + " heeft geen geldige prijs");
        prijs.textContent = "Prijs niet beschikbaar";
        knop.disabled = true;
        knop.textContent = "Dit product is momenteel niet beschikbaar";
    }

    kaart.appendChild(prijs);

    knop.addEventListener("click", function () {
        bewaarProductInWinkelwagen(product);
        menuStatus.textContent = `${product.naam} is toegevoegd aan je winkelwagen!`;
        knop.textContent = `Toegevoegd!`;
        setTimeout(function () {
            knop.textContent = "In winkelwagen";
        }, 3000);
    });

    kaart.appendChild(knop);

    return kaart;
}

// Maakt een kader voor een categorie en gebruikt maakProductKaart om de producten uit deze categorie kaarten te maken
function maakCategorieKader(categorie, producten) {
    const kader = document.createElement("section");
    kader.className = "categorie-kader";

    const titel = document.createElement("h2");
    titel.textContent = categorie;
    kader.appendChild(titel);

    const productGrid = document.createElement("div");
    productGrid.className = "categorie-producten";

    producten.forEach(function (product) {
        productGrid.appendChild(maakProductKaart(product));
    });

    kader.appendChild(productGrid);
    return kader;
}

// Producten ophalen en laten printen
async function laadProducten() {
    const productenOverzicht = document.querySelector(".productenoverzicht");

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

        // Check welke producten een categorie hebben die niet in de lijst 'categorieen' staat
        const toonOverigeProducten = toonProducten.filter(function (product) {
            const hoortBijOverig = !categorieen.includes(product.categorie);

            if (hoortBijOverig) {
                console.warn("Product buiten de gedefinieerde categorieën gevonden:", product);
            }

            return hoortBijOverig;
        });

        categorieen.forEach(function (categorie) {
            const productenInCategorie = toonProducten.filter(function (product) {
                return product.categorie === categorie;
            });

            if (productenInCategorie.length == 0) {
                return;
            }

            productenOverzicht.appendChild(maakCategorieKader(categorie, productenInCategorie));
        });

        if (toonOverigeProducten.length > 0) {
            productenOverzicht.appendChild(maakCategorieKader("Overige producten", toonOverigeProducten));
        }

        menuStatus.textContent = toonProducten.length + " producten geladen";

    } catch (error) {
        console.error(error);
        menuStatus.textContent = "Het menu kon niet worden geladen.";
    }
}

laadProducten();


// --DARKMODE--
const darkKnop = document.querySelector("#dark-knop");

function toggleDarkmode() {
    document.documentElement.classList.toggle("donker");

    if (document.documentElement.classList.contains("donker")) {
        localStorage.setItem("darkmodeValue", "on");
    } else {
        localStorage.setItem("darkmodeValue", "off");
    }
}

function checkLocalStorageDarkmode() {
    if (localStorage.getItem("darkmodeValue") == "on") {
        document.documentElement.classList.add("donker");
    }
}

if (darkKnop) {
    darkKnop.addEventListener("click", toggleDarkmode);
}

checkLocalStorageDarkmode();


// --MAKKELIJKER LEZEN--
const accessibilityKnop = document.querySelector('#accessibility-knop');

function toggleAccessibility() {
    document.documentElement.classList.toggle('accessibility');

    if (document.documentElement.classList.contains('accessibility')) {
        localStorage.setItem('accessibilityValue', 'on');
    } else {
        localStorage.setItem('accessibilityValue', 'off');
    }
}

function checkLocalStorageAccessibility() {
    if (localStorage.getItem('accessibilityValue') == "on") {
        document.documentElement.classList.add('accessibility');
    }
}

if (accessibilityKnop) {
    accessibilityKnop.addEventListener('click', toggleAccessibility);
}

checkLocalStorageAccessibility();


// --OPENINGSTIJDEN--
const dagNaam = new Date().toLocaleDateString('nl-NL', { weekday: 'long' });
const dagNummer = new Date().getDate();
const maandNummer = new Date().getMonth() + 1; // Maanden tellen vanaf 0, dus +1

// Open of gesloten melding met openingstijden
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
document.getElementById("openGesloten").textContent = openGesloten;


// --FOTO'S HOMEPAGINA--
const koffieFoto = document.querySelector(".koffie-foto");

const koffieAfbeeldingen = [
    "../images/cozybrew-coffeetruck.webp",
    "../images/cozybrewcoffeebag.webp",
    "../images/cozycupcakes.webp"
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