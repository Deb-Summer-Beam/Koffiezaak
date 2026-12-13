const drinkInput = document.querySelector('#drink');
const amountInput = document.querySelector('#amount');
const button = document.querySelector('#button');
const printSection = document.querySelector('#print');

button.addEventListener('click', printOutcome);



function createSentence(drink, amount) {
    return `You ordered ${amount} cups of ${drink}`;
}

function printOutcome() {
    const output = createSentence(drinkInput.value, amountInput.value);
    printSection.textContent = output;
}

