// ⬜ one line here: get the card (its id is recipe-card)
const card = document.querySelector('#recipe-card');

// why: querySelector takes a CSS selector, so an id needs its # just like in the stylesheet
const button = document.querySelector('#dark-button');

// why: pass the function name without (), so the browser calls it on each click instead of right now
button.addEventListener('click', switchDark);

function switchDark() {
  // why: toggle adds the class when it's missing and removes it when it's there, so no if/else needed
  card.classList.toggle('dark');
}
