(function () {
  var toggle = document.querySelector(".menu-toggle");
  var panel = document.getElementById("menu-panel");
  if (!toggle || !panel) return;
  var timer = null;
  function open() {
    if (timer) { clearTimeout(timer); timer = null; }
    panel.hidden = false;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { panel.classList.add("open"); });
    });
    toggle.setAttribute("aria-expanded", "true");
  }
  function close() {
    if (panel.hidden) return;
    panel.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    timer = setTimeout(function () { panel.hidden = true; timer = null; }, 230);
  }
  toggle.addEventListener("click", function () {
    if (panel.classList.contains("open")) { close(); } else { open(); }
  });
  var closeBtn = panel.querySelector(".menu-close");
  if (closeBtn) closeBtn.addEventListener("click", close);
  panel.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) close();
  });
  document.addEventListener("click", function (e) {
    if (panel.classList.contains("open") && !(e.target.closest && e.target.closest(".mainnav"))) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("open")) { close(); toggle.focus(); }
  });
})();
