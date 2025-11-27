/* ---------- SKILL BARS ON SCROLL ---------- */
const skillBars = document.querySelectorAll(".progress");
window.addEventListener("scroll", () => {
  let skills = document.getElementById("skills");
  if (!skills) return;
  let pos = skills.getBoundingClientRect().top;

  if (pos < window.innerHeight - 150) {
    skillBars.forEach(bar => {
      bar.style.width = bar.getAttribute("data-progress") + "%";
    });
  }
});

// CONTACT FORM LOCAL STORAGE SAVE
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let formMessage = document.getElementById("formMessage");

    // Validation
    if (name === "" || email === "" || message === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill all fields!";
        return;
    }

    // Prepare JSON data
    let contactData = {
        name: name,
        email: email,
        message: message,
        time: new Date().toLocaleString()
    };

    // Save to LocalStorage
    localStorage.setItem("contactFormData", JSON.stringify(contactData));

    // Success message
    formMessage.style.color = "green";
    formMessage.textContent = "Message sent successfully! Data saved to LocalStorage.";

    // Reset form
    document.getElementById("contactForm").reset();
});


/* ---------- PROJECT CARDS CLICK → OPEN ---------- */
document.querySelectorAll(".project").forEach(card => {
  card.addEventListener("click", () => {
    let link = card.getAttribute("data-link");
    if (link) {
      // open in new tab:
      window.open(link, "_blank");
    }
  });
});

/* ---------- CANVAS DRAWING (fixed) ---------- */
const canvas = document.getElementById("myCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");

  // Clear canvas (in case of redraw)
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // background rectangle
  ctx.fillStyle = "#2575fc";
  ctx.fillRect(10, 40, canvas.width - 20, 120);

  // text
  // ensure font matches available web font; Poppins is imported in CSS
  ctx.fillStyle = "white";
  ctx.font = "18px Poppins, sans-serif";

  // center text horizontally and vertically inside the colored rect
  const text = "Hello Pramisha";
  const textMetrics = ctx.measureText(text);
  const textX = (canvas.width - textMetrics.width) / 2;
  const rectTop = 40;
  const rectHeight = 120;
  const textY = rectTop + rectHeight / 2 + 6; // +6 to better vertically center
  ctx.fillText(text, textX, textY);
}

/* ---------- IMAGE SLIDER ---------- */
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

function showSlide() {
  if (!slides || slides.length === 0) return;
  slides.forEach(s => s.classList.remove("active"));
  slides[slideIndex].classList.add("active");
}

if (nextBtn) {
  nextBtn.onclick = () => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide();
  };
}

if (prevBtn) {
  prevBtn.onclick = () => {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide();
  };
}

if (slides.length > 0) showSlide();

setInterval(() => {
  if (slides.length === 0) return;
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide();
}, 4000);

/* ---------- DARK / LIGHT MODE ---------- */
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    // toggle button text
    themeToggle.innerText = document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
  });
}

/* ---------- BACK TO TOP ---------- */
const back = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (!back) return;
  back.style.display = window.scrollY > 400 ? "block" : "none";
});
if (back) back.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

/* ---------- PORTFOLIO BUTTON ---------- */
const portfolioBtn = document.querySelector(".portfolio-btn");
if (portfolioBtn) {
  portfolioBtn.addEventListener("click", () => {
    // smooth scroll instead of direct href change
    const port = document.querySelector("#portfolio");
    if (port) port.scrollIntoView({ behavior: "smooth" });
  });
}
