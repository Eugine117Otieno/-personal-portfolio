
/* MOBILE NAVIGATION */
function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("show");
}

/* CONTACT FORM */
function sendMessage(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("Portfolio Contact Message");

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    // Replace with your own email
    const myEmail = "otieno117eugine@gmail.com";

    window.location.href =
        "mailto:" + myEmail +
        "?subject=" + subject +
        "&body=" + body;
}
