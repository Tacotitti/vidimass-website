(function () {
  var toggle = document.getElementById("nav-toggle");
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("site-nav");
  if (burger && nav && toggle) {
    burger.addEventListener("click", function (event) {
      event.preventDefault();
      toggle.checked = !toggle.checked;
      nav.classList.toggle("is-open", toggle.checked);
      burger.setAttribute("aria-expanded", toggle.checked ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.checked = false;
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  var params = new URLSearchParams(location.search);
  var service = params.get("service");
  var pkg = params.get("package");
  if (service) {
    var serviceField = document.querySelector('select[name="service"]');
    if (serviceField) serviceField.value = service;
  }
  if (pkg) {
    var packageField = document.querySelector('select[name="package"]');
    if (packageField) packageField.value = pkg;
  }
})();
