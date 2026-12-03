// 03 · Clicking "Bigger text" puts the class "big-text" on the opening-hours section; clicking again takes it off.
// Done when: first click = the opening hours get bigger, second click = normal size again.
const hours = document.querySelector('#opening-hours');

const button = document.querySelector('#big-text-button');

button.addEventListener('click', makeBig);

function makeBig() {
    hours.classList.toggle('big-text');
}