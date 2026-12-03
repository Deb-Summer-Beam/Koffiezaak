// 01 · Shows how many stamps are left until a free coffee.
// Done when: click = "3 stamps to go until a free coffee." appears below the button.
const button = document.querySelector('#stamp-button');
const stamps = document.querySelector('#stamps');

button.addEventListener('click', showStampsLeft);

// why: this function only calculates; it doesn't touch the page, so you can reuse it anywhere
function stampsLeft(stampsNeeded, stampsYouHave) {
  // ⬜ one line here: give back how many stamps are still missing
  return stampsNeeded - stampsYouHave;
}

function showStampsLeft() {
  // why: the caller catches the answer in a const and decides itself where it goes on the page
  const left = stampsLeft(10, 7);
  stamps.textContent = `${left} stamps to go until a free coffee.`;
}
