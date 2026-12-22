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
// =========================================
// NAVEGAÇÃO ON TIC - MENUS SUSPENSOS
// =========================================

document.querySelectorAll(".dropdown-btn").forEach(button => {

    button.addEventListener("click", () => {

        const dropdown = button.closest(".nav-dropdown");
        const estavaAberto = dropdown.classList.contains("open");

        document.querySelectorAll(".nav-dropdown").forEach(item => {
            item.classList.remove("open");

            const btn = item.querySelector(".dropdown-btn");
            if (btn) btn.setAttribute("aria-expanded", "false");
        });

        if (!estavaAberto) {
            dropdown.classList.add("open");
            button.setAttribute("aria-expanded", "true");
        }

    });

});


// Fechar menus ao clicar fora

document.addEventListener("click", event => {

    if (!event.target.closest(".nav-dropdown")) {

        document.querySelectorAll(".nav-dropdown").forEach(item => {

            item.classList.remove("open");

            const button = item.querySelector(".dropdown-btn");
            if (button) button.setAttribute("aria-expanded", "false");

        });

    }

});


// Fechar menus com Escape

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        document.querySelectorAll(".nav-dropdown").forEach(item => {

            item.classList.remove("open");

            const button = item.querySelector(".dropdown-btn");
            if (button) button.setAttribute("aria-expanded", "false");

        });

    }

});