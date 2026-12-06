const btn = document.getElementById("lang-btn");
let lang = "ar";

btn.addEventListener("click", function () {
  lang = lang === "ar" ? "en" : "ar";

  const items = document.querySelectorAll("[data-ar]");
  items.forEach(function (el) {
    el.textContent = el.dataset[lang];
  });

  btn.textContent = lang === "ar" ? "English" : "عربي";
});
