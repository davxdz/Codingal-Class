// footer year
document.getElementById("year").textContent = new Date().getFullYear();

// contact form. Check each field, then open the visitor's email app
const MY_EMAIL = "davidgriffinbeau@gmail.com"; // change this to an address an adult agrees to show
const form = document.getElementById("form");
const nameBox = document.getElementById("name");
const emailBox = document.getElementById("email");
const messagebBox = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const nameOk = nameBox.value.trim().length >= 2;
    const emailOk = emailBox.value.includes("@");
    const messageOk = messagebBox.value.trim().length >= 10;
    nameBox.classList.toggle("is-invalid", !nameOk);
    emailBox.classList.toggle("is-invalid", !emailOk);
    messageBox.classList.toggle("is-invalid", !messageOk);

    if (nameOk && emailOk && messageOk) {
        const subject = "Portfolio message from " + nameBox.value.trim();
        const body = messageBox.value.trim() + "\n\nFrom: " + emailBox.value.trim();
        window.location.href =
        "mailto:" + MY_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
        form.reset();
    }
});