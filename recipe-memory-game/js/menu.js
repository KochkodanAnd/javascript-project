function setupMenu() {
  const burgerBtn = document.getElementById("burgerBtn");
  const mainMenu = document.getElementById("mainMenu");

  if (!burgerBtn || !mainMenu) {
    return;
  }

  burgerBtn.addEventListener("click", function () {
    mainMenu.classList.toggle("menu-open");
    burgerBtn.classList.toggle("burger-active");
  });
}
