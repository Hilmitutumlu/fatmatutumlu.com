// Yazılar sayfasında ?kategori=… ile süzme
(function () {
  var secili = new URLSearchParams(location.search).get("kategori") || "";
  var dugmeler = document.querySelectorAll(".kategoriler a");
  if (!dugmeler.length) return;
  dugmeler.forEach(function (a) {
    a.setAttribute("aria-current", a.dataset.kategori === secili ? "true" : "false");
  });
  if (!secili) return;
  document.querySelectorAll(".yazi-arsivi .fihrist li").forEach(function (li) {
    li.hidden = li.dataset.kategori !== secili;
  });
  document.querySelectorAll(".yil-grubu").forEach(function (g) {
    g.hidden = !g.querySelector(".fihrist li:not([hidden])");
  });
})();
