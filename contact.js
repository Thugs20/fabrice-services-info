// Initialise EmailJS
document.addEventListener("DOMContentLoaded", function() {

  emailjs.init("wNZ091NbVmDr9SJzH");

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm("service_qo15ze4", "template_lykcvjq", this)
      .then(() => {
        status.innerHTML = "<p style='color:#6C63FF;'>Message envoyé avec succès ! ✅</p>";
        form.reset();
      })
      .catch((error) => {
        status.innerHTML = "<p style='color:red;'>Erreur lors de l'envoi ❌</p>";
        console.error("Erreur EmailJS:", error);
      });

  });

});








