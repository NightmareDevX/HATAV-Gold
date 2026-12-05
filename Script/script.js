const about = document.querySelector(".about-visual");
const image = about.querySelector("img");

about.addEventListener("mousemove", (e) => {
    const rect = about.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    image.style.transform =
        `translate(${x * 30}px, ${y * 30}px) scale(1.2)`;
});

about.addEventListener("mouseleave", () => {
    image.style.transform = "translate(0, 0) scale(1.2)";
});
