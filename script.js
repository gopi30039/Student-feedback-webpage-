const ratings = { teaching: 0, course: 0, facilities: 0, overall: 0 };

document.querySelectorAll(".stars").forEach(group => {
  const key = group.dataset.rating;
  const buttons = [...group.querySelectorAll("button")];

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      ratings[key] = index + 1;
      buttons.forEach((star, starIndex) => {
        star.classList.toggle("active", starIndex <= index);
        star.setAttribute("aria-pressed", starIndex === index ? "true" : "false");
      });
    });
  });
});

const form = document.getElementById("feedbackForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", event => {
  event.preventDefault();

  const missingRating = Object.values(ratings).some(value => value === 0);
  if (missingRating) {
    alert("Please give a star rating for all four feedback categories.");
    return;
  }

  // Demo only: response is kept in this browser's local storage.
  const response = {
    studentName: document.getElementById("studentName").value.trim(),
    registerNumber: document.getElementById("regNo").value.trim(),
    department: document.getElementById("department").value,
    year: document.getElementById("year").value,
    subject: document.getElementById("subject").value.trim(),
    faculty: document.getElementById("faculty").value.trim(),
    ratings: { ...ratings },
    comments: document.getElementById("comments").value.trim(),
    submittedAt: new Date().toISOString()
  };

  try {
    const saved = JSON.parse(localStorage.getItem("studentFeedbackResponses") || "[]");
    saved.push(response);
    localStorage.setItem("studentFeedbackResponses", JSON.stringify(saved));
  } catch (error) {
    console.warn("Could not save feedback in this browser.", error);
  }

  form.hidden = true;
  successMessage.hidden = false;
});

document.getElementById("newFeedback").addEventListener("click", () => {
  form.reset();
  Object.keys(ratings).forEach(key => ratings[key] = 0);
  document.querySelectorAll(".stars button").forEach(button => {
    button.classList.remove("active");
    button.removeAttribute("aria-pressed");
  });
  successMessage.hidden = true;
  form.hidden = false;
});
