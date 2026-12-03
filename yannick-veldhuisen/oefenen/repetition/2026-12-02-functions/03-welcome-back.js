// 03 · A function takes a name and a number of visits and gives back the sentence
//      "Welcome back, Noor! This is visit 4." It does not touch the page.
//      A second function runs on the button click (#welcome-button), calls the first one
//      with "Noor" and 4, catches the sentence in a const and puts it in the <p id="welcome">.
// Done when: click = "Welcome back, Noor! This is visit 4." appears below the button.
const welcomeButton = document.querySelector('#welcome-button');
const welcome = document.querySelector('#welcome');

welcomeButton.addEventListener('click', showWelcomeMessage);

function welcomeMessage(name, visits) {
    return `Welcome back, ${name}! This is visit ${visits}.`
}

function showWelcomeMessage() {
    const message = welcomeMessage('Noor', 4);
    welcome.textContent = message;
}