const imagen = document.getElementById('btnLumalee');
const audio = document.getElementById('audioLumalee');

imagen.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        // Opcional: añade una clase para que se note que está sonando
        imagen.style.filter = "brightness(1.2) drop-shadow(0 0 10px blue)"; 
    } else {
        audio.pause();
        audio.currentTime = 0; // Esto hace que si le das clic otra vez, empiece desde el inicio
        // Quitamos el efecto visual
        imagen.style.filter = "brightness(1)";
    }
});