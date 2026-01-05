document.addEventListener("DOMContentLoaded", () => {

  console.log("JS listo");

  const tones = document.querySelectorAll(".brand-item");
  const songSection = document.getElementById("step-2");
  const songList = document.getElementById("perfume-list");
  const backButtons = document.querySelectorAll(".back-btn");
  const songsByTone = {
    "do mayor": [
      { nombre: "El Espíritu de Dios se mueve" },
      { nombre: "En ese nombre" },
      { nombre: "La sangre de Cristo" },
      { nombre: "Qué bueno es Jesucristo" },
      { nombre: "Solamente en Cristo" },
      { nombre: "Tu misericordia" },
      { nombre: "El amor de Dios" },
      { nombre: "El gozo de Jehová" },
      { nombre: "Hay una fiesta" },
      { nombre: "Un altar" },
      { nombre: "Si toda Colombia" },
      { nombre: "Oh qué regalo" },
      { nombre: "Yo vivo porque Cristo" },
      { nombre: "Ya viene Cristo" },
      { nombre: "Damos gracias al Señor" }
    ],
    "re mayor": [
      { nombre: "En esta reunión" },
      { nombre: "Espíritu de Dios desciende" },
      { nombre: "Los salvados cantan" },
      { nombre: "No hay Dios" },
      { nombre: "Hay un pueblo" },
      { nombre: "Jacob luchó" },
      { nombre: "Mirad bendecid" },
      { nombre: "Mi corazón contento" },
      { nombre: "Soy libertado" },
      { nombre: "El Espíritu Santo que" },
      { nombre: "Yo tengo el Cristo vivo" },
      { nombre: "El culto de hoy" },
      { nombre: "Testifiquemos" },
      { nombre: "Estamos de fiesta" },
      { nombre: "La iglesia es tuya" },
      { nombre: "Quién dijo que no" },
      { nombre: "Si has conocido al Señor" },
      { nombre: "Vamos a alabar" },
      { nombre: "Yo quiero un avivamiento" },
      { nombre: "Dale un toque" },
      { nombre: "Te alabarán oh Jehová" },
      { nombre: "El nombre de Jesús es dulce" },
      { nombre: "Esta es una fiesta" },
      { nombre: "Siento que me lleno" }
    ],
    "mi mayor": [
      { nombre: "Honra y gloria" },
      { nombre: "Yo siento gozo" },
      { nombre: "Hay un motivo" },
      { nombre: "Jehová está en su templo" },
      { nombre: "Vamos por montes" },
      { nombre: "Soy feliz" },
      { nombre: "Una vez andaba yo" }
    ],
    "sol mayor": [
      { nombre: "Es un canto de" },
      { nombre: "La fuente" },
      { nombre: "Mirad cuán bueno" },
      { nombre: "Si mi pueblo se humilla" },
      { nombre: "Si quito la mirada" },
      { nombre: "Viva el evangelio" },
      { nombre: "Yo siento en mí" },
      { nombre: "Yo quiero sentir" },
      { nombre: "El Cristo de poder" },
      { nombre: "Estoy alegre" },
      { nombre: "Yo vine a adorar a Dios" }
    ],
    "la mayor": [
      { nombre: "Estoy alegre" },
      { nombre: "La dulce presencia" },
      { nombre: "Por todo el mundo" },
      { nombre: "Yo vine a adorar a Dios" },
      { nombre: "Yo vengo a tu presencia" },
      { nombre: "Gracias Señor" },
      { nombre: "Quién como tú" },
      { nombre: "Oh qué alegría" }
    ],
    "la menor": [
      { nombre: "Este avivamiento" },
      { nombre: "Esta alabanza es" },
      { nombre: "Qué bonito es" },
      { nombre: "Una zarza" },
      { nombre: "Somos más que vencedores" },
      { nombre: "Yo me alegré" },
      { nombre: "Yo he creído" },
      { nombre: "Te espero" },
      { nombre: "Gocémonos" },
      { nombre: "Vamos escalando" }
    ],
    "si menor": [
      { nombre: "Hay victoria" },
      { nombre: "Aunque un ejército" }
    ],
    "re menor": [
      { nombre: "Jesucristo es tan" },
      { nombre: "Vamos a romper" },
      { nombre: "Adoremos al Rey" },
      { nombre: "Santo dicen" },
      { nombre: "La alabanza a Dios" },
      { nombre: "En el altar de Dios" },
      { nombre: "Para ti oh Señor" },
      { nombre: "El Cristo de Nazaret" },
      { nombre: "Enviado soy de Dios" }
    ],
    "mi menor": [
      { nombre: "Jesucristo es tan" },
      { nombre: "El León de Judá" },
      { nombre: "La fortaleza" },
      { nombre: "Sin Dios nada" },
      { nombre: "Estamos reunidos" },
      { nombre: "Dios está aquí" },
      { nombre: "Renuévame Señor" },
      { nombre: "Digno de gloria" },
      { nombre: "De gloria en gloria" }
    ],
    "sol menor": [
      { nombre: "Yo navegaré" }
    ]
  };
  /* =====================
     CLICK EN TONOS
  ===================== */
  tones.forEach(tone => {
    tone.addEventListener("click", () => {

      // quitar activo anterior
      tones.forEach(t => t.classList.remove("active"));

      // activar actual
      tone.classList.add("active");

      // vibración móvil
      if (navigator.vibrate) navigator.vibrate(40);

      const selectedTone = tone.dataset.brand.toLowerCase();

      // limpiar lista
      songList.innerHTML = "";

      // cargar canciones
      if (songsByTone[selectedTone]) {
        songsByTone[selectedTone].forEach(song => {
          const li = document.createElement("li");
          li.textContent = song.nombre;
          li.classList.add("perfume-item");
          songList.appendChild(li);
        });
      } else {
        songList.innerHTML = "<li>No hay canciones registradas</li>";
      }

      // mostrar sección aparte
      songSection.classList.remove("hidden");
    });
  });

  /* =====================
     BOTÓN ATRÁS
  ===================== */
  backButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      songSection.classList.add("hidden");
      tones.forEach(t => t.classList.remove("active"));
    });
  });

});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js")
      .then(() => console.log("Service Worker registrado"))
      .catch(err => console.log("Error SW", err));
  });
}
