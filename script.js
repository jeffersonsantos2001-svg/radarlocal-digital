(function () {
  var WHATSAPP = "5561995139912";

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px 120px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    /* Safety net: content must never stay hidden if scrolling/IO stalls. */
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    }, 1600);
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* Lead form -> WhatsApp with prefilled message */
  var form = document.getElementById("lead-form");
  var note = document.getElementById("form-note");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var nome = document.getElementById("f-nome").value.trim();
    var empresa = document.getElementById("f-empresa").value.trim();
    var bairro = document.getElementById("f-bairro").value.trim();
    var pacote = document.getElementById("f-pacote").value;

    var missing = [];
    if (!nome) missing.push("seu nome");
    if (!empresa) missing.push("o nome da empresa");
    if (!bairro) missing.push("o bairro/região");
    if (missing.length) {
      note.textContent = "Falta preencher: " + missing.join(", ") + ".";
      note.style.color = "#FCA5A5";
      var firstEmpty = !nome ? "f-nome" : (!empresa ? "f-empresa" : "f-bairro");
      document.getElementById(firstEmpty).focus();
      return;
    }

    var message =
      "Olá! Quero uma análise gratuita do perfil da minha empresa no Google.\n\n" +
      "Nome do responsável: " + nome + "\n" +
      "Empresa: " + empresa + "\n" +
      "Bairro/Região: " + bairro + "\n" +
      "Pacote de interesse: " + pacote;

    var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener");
    note.textContent = "Abrindo o WhatsApp com sua mensagem pronta…";
    note.style.color = "";
  });

  /* Map centered on Ceilândia, Brasília – DF */
  var mapBox = document.getElementById("map-box");
  function showMapFallback() { mapBox.classList.add("unavailable"); }
  try {
    if (window.MapHelpers && typeof window.MapHelpers.mountMap === "function") {
      window.MapHelpers.mountMap(
        document.getElementById("map"),
        {
          places: [{ label: "Ceilândia, Brasília – DF", locality: "Ceilândia", region: "DF", country: "Brasil", lat: -15.81694, lng: -48.09682 }],
          baseStyle: "dark",
          zoom: 13
        },
        showMapFallback
      );
    } else {
      showMapFallback();
    }
  } catch (err) {
    showMapFallback();
  }
})();
