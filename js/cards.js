
const messages = [
    {
        title: "Amor de mi Vida",
        image: "assets/img/nataly2.jpeg",
        copy: "Cuanto mash diash pasan mash me enamoro de ti, cada dia me muestra poco a poco lo maravillosha q eresh y lo importante q eresh para mi 🫶"
    },
    {
        title: "Para ti",
        image: "assets/img/nataly3.jpeg",
        copy: "Shi pudiera pedir un deseo alash estrellas, le pediria tener un futuro mui bonito junto atu lado, sheria el mash hermosho deseo pero mash hermosha eresh tu :3"
    },
    {
        title: "Para Siempre",
        image: "assets/img/nataly1.jpeg",
        copy: "Entre millones de estrellash y q suerte haber coincidido contigo 💗"
    }
];

export function setupCards() {
    const modal = document.querySelector("#messageModal");
    const title = document.querySelector("#modalTitle");
    const copy = document.querySelector("#modalCopy");
    const image = document.querySelector("#modalImage");
    const close = document.querySelector("#closeModal");
    const back = document.querySelector("#backButton");

    function closeModal() {
        modal.classList.add("is-hidden");
        modal.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll("[data-message]").forEach(button => {
        button.addEventListener("click", () => {
            const message = messages[Number(button.dataset.message)];

            title.textContent = message.title;
            copy.textContent = message.copy;
            image.src = message.image;

            modal.classList.remove("is-hidden");
            modal.setAttribute("aria-hidden", "false");
            close.focus();
        });
    });

    close.addEventListener("click", closeModal);
    back.addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeModal();
    });
}
