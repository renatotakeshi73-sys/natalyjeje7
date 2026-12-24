
import { createGalaxy } from "./galaxy.js";
import { setupCards } from "./cards.js";
import { setupMusic } from "./music.js";

const intro = document.querySelector("#intro");
const universe = document.querySelector("#universe");
const enterButton = document.querySelector("#enterButton");

let galaxyStarted = false;

enterButton.addEventListener("click", () => {
    intro.classList.add("is-hidden");
    universe.classList.remove("is-hidden");

    if (!galaxyStarted) {
        createGalaxy(
            document.querySelector("#galaxyCanvas")
        );

        galaxyStarted = true;
    }
});

setupCards();
setupMusic();
