// Front-end demo interactions. Real accounts, scores and admin controls need a secure backend.
document.addEventListener("DOMContentLoaded", () => {
  const search = document.querySelector("#gameSearch");
  if (search) {
    const cards = [...document.querySelectorAll("[data-game-card]")];
    const empty = document.querySelector("#noResults");
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      let count = 0;
      cards.forEach(card => {
        const show = (card.dataset.search || card.innerText).toLowerCase().includes(q);
        card.hidden = !show;
        if (show) count++;
      });
      if (empty) empty.hidden = count !== 0;
    });
  }

  const demoLogin = document.querySelector("#demoLogin");
  if (demoLogin) demoLogin.addEventListener("submit", e => {
    e.preventDefault();
    const msg = document.querySelector("#loginMessage");
    msg.textContent = "This is a preview only. No password was sent or saved. Secure sign-in will be added after a backend is connected.";
  });

  const feedback = document.querySelector("#feedbackForm");
  if (feedback) feedback.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(feedback);
    const subject = encodeURIComponent("SK Gaming Hub feedback");
    const body = encodeURIComponent(
      "Name: " + (data.get("name") || "") + "\nRating: " + (data.get("rating") || "") +
      "\nMessage: " + (data.get("message") || "")
    );
    const email = window.SKG_CONFIG && window.SKG_CONFIG.contactEmail;
    const msg = document.querySelector("#feedbackMessage");
    if (!email || email.includes("YOUR_EMAIL")) {
      msg.textContent = "Before sending, add your official contact email in js/config.js. The form does not upload or store your message.";
      return;
    }
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    msg.textContent = "Your email app should open with the feedback ready to send.";
  });

  const contact = document.querySelector("#contactForm");
  if (contact) contact.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(contact);
    const email = window.SKG_CONFIG && window.SKG_CONFIG.contactEmail;
    const msg = document.querySelector("#contactMessage");
    if (!email || email.includes("YOUR_EMAIL")) {
      msg.textContent = "Set your official email in js/config.js first. Nothing has been sent.";
      return;
    }
    const subject = encodeURIComponent("Website contact: " + data.get("subject"));
    const body = encodeURIComponent("Name: " + data.get("name") + "\nReply email: " + data.get("email") + "\n\n" + data.get("message"));
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    msg.textContent = "Your email app should open. Review and press Send there.";
  });

  const scoreForm = document.querySelector("#scoreForm");
  if (scoreForm) scoreForm.addEventListener("submit", e => {
    e.preventDefault();
    document.querySelector("#scoreMessage").textContent =
      "Demo only: scores are not verified or shared online. A real global leaderboard needs game integration and a server-side database.";
  });
});
