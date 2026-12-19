let changeBtn = document.querySelector("#change-btn");
let colorCode = document.querySelector("#color-code");
changeBtn.addEventListener("click", function () {
  let newColor = getRandomColor();
  colorCode.textContent = newColor;
  document.body.style.backgroundColor = newColor;
});

function getRandomColor() {
  let letters = "0123456789abcdef";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    let randomIndex = Math.floor(Math.random() * 16);
    color += letters[randomIndex];
  }

  return color;
}
