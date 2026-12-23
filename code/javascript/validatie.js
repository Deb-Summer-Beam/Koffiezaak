export function valideerInput(inputVeld) {
    const input = inputVeld.value.trim();
    const veldNaam = inputVeld.name;

    if (input === "") {
        return `Vul een ${veldNaam} in`;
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
        if (inputVeld.validity.patternMismatch) {
            return `Vul een geldig telefoonnummer in`;
        }
    }

    if (veldNaam === "email") {
        if (!inputVeld.validity.valid) {
            return `Vul een geldig e-mailadres in`;
        }
    }

    return "";
}