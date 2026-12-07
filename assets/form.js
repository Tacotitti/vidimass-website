(function () {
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
