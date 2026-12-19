let increaseBtn = document.querySelector("#increase");
let decreaseBtn = document.querySelector("#decrease");
let resetBtn = document.querySelector("#reset");
let count = document.querySelector("#count");

let counter = 0;
const MAX = 100;
const MIN = -100;

increaseBtn.addEventListener("click", function () {
  if (counter < MAX) {
    counter += 1;
    updateUi();
  }
  console.log(counter);
});

decreaseBtn.addEventListener("click", function () {
  if (counter > MIN) {
    counter -= 1;
    updateUi();
  }
  console.log(counter);
});

resetBtn.addEventListener("click", function () {
  counter = 0;
  updateUi();
  console.log(counter);
});

function updateUi() {
  count.classList.remove("positive", "negative");
  count.textContent = counter;

  if (counter < 0) {
    count.classList.add("negative");
  }

  if (counter > 0) {
    count.classList.add("positive");
  }
}
