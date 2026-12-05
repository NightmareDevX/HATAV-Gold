
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "☾";
    } else {
        themeToggle.textContent = "☀";
    }

});

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
    const message = contactForm.querySelector("textarea").value;

    if (!name || !email || !subject || !message) {
        alert("Please fill in all fields!");
        return;
    }

    alert(`Thank you ${name}! Your message has been received.`);

    contactForm.reset();
});
