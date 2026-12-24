export function setupMusic() {
    const audio = document.querySelector("#backgroundMusic");
    const button = document.querySelector("#musicButton");

    let playing = false;

    button.addEventListener("click", async () => {
        if (!playing) {
            try {
                await audio.play();

                playing = true;
                button.innerHTML = "♫ <span>Pausar</span>";

            } catch (error) {
                console.error("Error al reproducir:", error);
                alert("No se pudo reproducir la música. Revisa el archivo MP3.");
            }

        } else {
            audio.pause();
            playing = false;
            button.innerHTML = "♫ <span>Música</span>";
        }
    });
}