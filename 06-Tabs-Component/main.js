let btnTabs = document.querySelector(".tab-buttons");

btnTabs.addEventListener("click", function (e) {
  if (!e.target.classList.contains("tab-btn")) return;
  let btnName = e.target.dataset.tab;
  let tabContent = btnTabs.closest(".tabs").querySelector("#" + btnName);

  let tabContentAll = btnTabs.closest(".tabs").querySelectorAll(".tab-content");
  tabContentAll.forEach((element) => {
    element.classList.remove("active");
  });
  tabContent.classList.add("active");

  let tabBtnAll = btnTabs.querySelectorAll(".tab-btn");
  tabBtnAll.forEach((element) => {
    element.classList.remove("active");
  });
  e.target.classList.add("active");
});
