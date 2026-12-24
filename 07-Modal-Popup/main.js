let openBtn = document.querySelector("#open-btn");
let overlay = document.querySelector("#overlay");

openBtn.addEventListener("click", function (e) {
  overlay.classList.add("open");
});

overlay.addEventListener("click", function (e) {
  if (
    e.currentTarget === e.target ||
    e.target.classList.contains("close-btn")
  ) {
    overlay.classList.remove("open");
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    overlay.classList.remove("open");
  }
});
