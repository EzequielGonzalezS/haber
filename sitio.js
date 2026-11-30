// Botón de música: la reproduce o la pausa al hacer clic
// (el navegador solo deja sonar el audio después de un clic del usuario)

let musica = document.getElementById("musica");
let boton = document.getElementById("btnMusica");

boton.addEventListener("click", function () {
  if (musica.paused) {
    musica.volume = 0.3;
    musica.play();
    boton.textContent = "♪ Pausar";
    boton.setAttribute("aria-pressed", "true");
  } else {
    musica.pause();
    boton.textContent = "♪ Música";
    boton.setAttribute("aria-pressed", "false");
  }
});
