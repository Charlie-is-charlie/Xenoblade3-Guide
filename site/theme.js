(function () {
  try {
    var raw = localStorage.getItem("zenoblade3-guide-v1");
    var theme = raw ? (JSON.parse(raw).theme || "dark") : "dark";
    document.documentElement.dataset.theme = theme === "light" ? "light" : "dark";
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
  }
})();
