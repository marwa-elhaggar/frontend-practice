let accordion = document.querySelector(".accordion");

accordion.addEventListener("click", function (e) {
  console.log(e.target);
  if (!e.target.classList.contains("question")) return;
  const clickedItem = e.target.closest(".item");
  document.querySelectorAll(".item").forEach(function (item) {
    if (item !== clickedItem) {
      item.classList.remove("active");
    }
  });
  e.target.closest(".item ").classList.toggle("active");
});
