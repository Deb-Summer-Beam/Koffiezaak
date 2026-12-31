import { listenersToevoegen, valideerVelden } from "./validatie.js";

const contactSubmitForm = document.querySelector('#contact-form');
const contactFormStatus = document.querySelector('#contact-form-status');

contactSubmitForm.addEventListener('submit', submitContactForm);

const velden = [
    "naam",
    "email",
    "bericht"
];

// Voegt voor elk veld eventListeners 'blur' en 'input' toe wanneer de pagina laadt
velden.forEach(listenersToevoegen);

function submitContactForm(event) {
    event.preventDefault();
    contactFormStatus.textContent = "";

    if (!valideerVelden(velden)){
        return;
    }
    
    contactSubmitForm.reset();
    contactFormStatus.textContent = "Bericht is succesvol verzonden";
}