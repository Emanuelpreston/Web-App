const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  feedback.textContent = "";
  feedback.className = "form-feedback";

  const data = {
    firstName: document.getElementById("firstName").value.trim(),
    lastName: document.getElementById("lastName").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    message: document.getElementById("message").value.trim(),
    privacyAccepted: document.getElementById("privacyCheck").checked,
  };

  if (!data.firstName || !data.lastName || !data.email || !data.message) {
    feedback.textContent = "Please fill in all required fields.";
    feedback.classList.add("error");
    return;
  }

  if (!data.privacyAccepted) {
    feedback.textContent = "Please agree to the Privacy Policy before submitting.";
    feedback.classList.add("error");
    return;
  }

  // Later, replace this block with your real Node.js + MySQL endpoint:
  // const res = await fetch("/api/contact", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(data),
  // });

  feedback.textContent = "Thanks! Your enquiry has been sent.";
  feedback.classList.add("success");
  form.reset();
});


window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");
});
