// ⬜ one line here: get the pie
const applePie = document.querySelector('#apple-pie');
// ⬜ one line here: get the button
const button = document.querySelector('#sold-out-button');

button.addEventListener('click', switchSoldOut);

function switchSoldOut() {
  applePie.classList.toggle('sold-out');
  // ⬜ one line here: the class "sold-out" on the pie goes on / off

}
