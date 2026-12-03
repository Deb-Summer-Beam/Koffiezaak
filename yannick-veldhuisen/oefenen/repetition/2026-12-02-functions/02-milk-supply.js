// 02 · Shows how many litres of milk 40 cups need at 150 ml per cup (1000 ml = 1 litre).
// Done when: click = "Order 6 litres of milk." appears below the button.
const button = document.querySelector('#milk-button');
const milk = document.querySelector('#milk');

button.addEventListener('click', showMilk);

function litresNeeded(cups, mlPerCup) {
  // ⬜ one line here: give back the litres (not the ml)
  return cups * mlPerCup;
}

function showMilk() {
  // ⬜ one line here: call litresNeeded with 40 and 150, catch the answer in a const
  // ⬜ one line here: put "Order … litres of milk." on the page
  const need = litresNeeded(40, 0.150);
  milk.textContent = `Order ${need} litres of milk.`;
}
