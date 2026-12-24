let slider = document.querySelectorAll(".slide");
let prevBtn = document.querySelector("#prev-btn");
let nextBtn = document.querySelector("#next-btn");
let dotsContainer = document.querySelector("#dots");

let slideNum = 0;


function showSlide(index) {
  if (index >= slider.length) {
    index = 0;
  }

  if (index < 0) {
    index = slider.length - 1;
  }

  slider.forEach((element) => {
    element.classList.remove("active");
  });

  slider[index].classList.add("active");

  slideNum = index;

  const dots = document.querySelectorAll(".dot");
  dots.forEach(function (dot) {
    dot.classList.remove("active");
  });
  dots[index].classList.add("active");
}

prevBtn.addEventListener("click", function () {
  showSlide(slideNum - 1);
});

nextBtn.addEventListener("click", function () {
  showSlide(slideNum + 1);
});

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") {
    showSlide(slideNum - 1);
  }
  if (e.key === "ArrowRight") {
    showSlide(slideNum + 1);
  }
});

dotsContainer.addEventListener("click", function (e) {
  if (!e.target.classList.contains("dot")) return;

  showSlide(Number(e.target.dataset.index));
});

for (let i = 0; i < slider.length; i++) {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.dataset.index = i;
  dotsContainer.append(dot);
}

showSlide(0);