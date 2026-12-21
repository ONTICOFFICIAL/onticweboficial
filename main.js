"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(a => {
    if (a.getAttribute("href") === current) a.setAttribute("aria-current", "page");
  });
  const toggle = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(opened));
  });
  const search = document.querySelector("#product-search");
  if (search) {
    const cards = [...document.querySelectorAll(".product")];
    const empty = document.querySelector("#empty-search");
    search.addEventListener("input", () => {
      let count = 0;
      cards.forEach(card => {
        const match = card.textContent.toLocaleLowerCase("pt-PT").includes(search.value.trim().toLocaleLowerCase("pt-PT"));
        card.hidden = !match; if (match) count++;
      });
      if (empty) empty.hidden = count > 0;
    });
  }
});
