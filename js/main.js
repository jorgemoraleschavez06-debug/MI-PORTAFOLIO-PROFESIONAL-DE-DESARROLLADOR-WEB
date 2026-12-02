const contactForm = document.querySelector("#contactForm");
const feedback = document.querySelector("#formFeedback");

if (contactForm && feedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    feedback.textContent = "¡Gracias! La validación se completó correctamente. para mas seguridad escriba a este correo: jorgemoraleschavez06@gmail.com";
    feedback.classList.add("feedback-success");
    contactForm.reset();
  });
}
