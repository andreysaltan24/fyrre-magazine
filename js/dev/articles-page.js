import "./main.min.js";
import "./marquee.min.js";
import "./common.min.js";
addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".categories__nav-button");
  const cards = document.querySelectorAll(".categories__article.post-article");
  const applyFilter = (filter) => cards.forEach(
    (card) => card.style.display = filter == "all" || card.querySelector(".post-article__label").textContent.toLowerCase() === filter ? "flex" : "none"
  );
  const setActiveBtn = (active) => buttons.forEach((button) => button.classList.toggle("--active", button === active));
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      applyFilter(filter);
      setActiveBtn(btn);
      sessionStorage.setItem("activeFilter", filter);
    });
  });
  const savedFilter = sessionStorage.getItem("activeFilter") || "all";
  const def = document.querySelector('.categories__nav-button[data-filter="all"]');
  setActiveBtn(document.querySelector(`.categories__nav-button[data-filter="${savedFilter}"]`) || def);
  applyFilter(savedFilter);
});
