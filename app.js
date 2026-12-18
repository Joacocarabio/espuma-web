// Cartel "Abierto ahora / Cerrado": lee el horario de la tabla [data-horario] en hora de Buenos Aires.
(function () {
  var cartel = document.querySelector("[data-estado]");
  var filas = document.querySelectorAll("[data-horario] tr[data-abre]");
  if (!cartel || !filas.length) return;

  var nombres = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  var partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Argentina/Buenos_Aires", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23"
  }).formatToParts(new Date());
  var p = {};
  partes.forEach(function (x) { p[x.type] = x.value; });
  var dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  var hora = Number(p.hour) + Number(p.minute) / 60;

  function turno(d) {
    for (var i = 0; i < filas.length; i++) {
      if (filas[i].dataset.dias.split(",").indexOf(String(d)) !== -1) {
        return { fila: filas[i], abre: Number(filas[i].dataset.abre), cierra: Number(filas[i].dataset.cierra) };
      }
    }
    return null;
  }

  var hoy = turno(dia);
  if (hoy) hoy.fila.classList.add("hoy");

  if (hoy && hora >= hoy.abre && hora < hoy.cierra) {
    cartel.textContent = "Abierto ahora, hasta las " + hoy.cierra + " h";
    cartel.classList.add("abierto");
  } else {
    for (var n = 0; n < 8; n++) {
      var d = (dia + n) % 7;
      var t = turno(d);
      if (t && (n > 0 || hora < t.abre)) {
        var cuando = n === 0 ? "hoy" : n === 1 ? "mañana" : "el " + nombres[d];
        cartel.textContent = "Cerrado ahora. Abrimos " + cuando + " a las " + t.abre + " h";
        break;
      }
    }
  }
  cartel.hidden = !cartel.textContent;
})();

// Acordeón: <details name="..."> ya abre de a uno por grupo; esto lo hace en navegadores viejos que no lo soportan.
(function () {
  if ("name" in HTMLDetailsElement.prototype) return;
  document.querySelectorAll("details[name]").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      document.querySelectorAll('details[name="' + d.getAttribute("name") + '"]').forEach(function (otro) {
        if (otro !== d) otro.open = false;
      });
    });
  });
})();
