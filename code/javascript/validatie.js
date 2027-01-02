function valideerInput(inputVeld) {
    const input = inputVeld.value.trim();
    const veldNaam = inputVeld.name;

    if (input === "") {
        return `Het veld ${veldNaam} mag niet leeg zijn`;
    }

    if (veldNaam === "postcode") {
        if (!/^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/.test(input)) {
            return `Vul een geldige postcode in`;
        }
    }

    if (veldNaam === "naam") {
        if (input.length < 2) {
            return `Vul een naam in met minimaal 2 tekens`;
        }
    }

    if (veldNaam === "telefoon") {
        const cijfers = input.replace(/[^0-9]/g, "");
        if (!/^\+?[0-9 -]+$/.test(input) || cijfers.length < 10 || cijfers.length > 15) {
            return `Vul een geldig telefoonnummer in`;
        }
    }

    if (veldNaam === "email") {
        if (!inputVeld.validity.valid) {
            return `Vul een geldig e-mailadres in`;
        }
    }

    if (veldNaam === "datum") {
        if (!inputVeld.validity.valid) {
            return `Kies vandaag of een latere datum`;
        }
    }

    if (veldNaam === "aantal") {
        if (!inputVeld.validity.valid) {
            return `Kies een heel aantal vanaf 1`;
        }
    }

    if (veldNaam === "adres") {
        if (!/[a-zA-Z]/.test(input) || !/[0-9]/.test(input)) {
            return `Vul een straat en huisnummer in`;
        }
    }

    if (veldNaam === "plaats") {
        if (/[0-9]/.test(input)) {
            return `Vul een geldige plaats in`;
        }
    }
    return "";
}

// Voegt eventListeners toe die per veldje validatie laat uitvoeren voor zowel 'blur' ald 'input'
export function listenersToevoegen(veldId) {
    const inputVeld = document.getElementById(veldId);
    inputVeld.addEventListener('blur', function () {
        valideerVeld(veldId);
    });
    inputVeld.addEventListener('input', function () {
        if (inputVeld.hasAttribute("aria-invalid")) {
            valideerVeld(veldId);
        }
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
export function valideerVelden(velden) {
    let allesGeldig = true;

    velden.forEach(function (veldId) {
        if (!valideerVeld(veldId)) {
            allesGeldig = false;
        }
    });
    return allesGeldig;
}