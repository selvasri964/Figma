
const home = document.querySelector("#home");
const register = document.querySelector("#register");
const success = document.querySelector("#success");

document.querySelector("#start").addEventListener("click", function () {
  home.hidden = true;
  register.hidden = false;
});

document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.querySelector("#name").value.trim();
  if (!name) {
    alert("Please enter your name");
    return;
  }
  document.querySelector("#message").textContent =
    "Thank you, " + name + ". See you at TechFest.";
  register.hidden = true;
  success.hidden = false;
});