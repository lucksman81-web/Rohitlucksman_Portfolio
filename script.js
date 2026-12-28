const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => navLinks.classList.toggle("show"));
navLinks
  .querySelectorAll("a")
  .forEach((link) =>
    link.addEventListener("click", () => navLinks.classList.remove("show")),
  );

document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const sender = String(formData.get("email")).trim();
  const subject = String(formData.get("subject")).trim();
  const message = String(formData.get("message")).trim();
  const body = `Name: ${name}\nEmail: ${sender}\n\n${message}`;
  const mailto = `mailto:rohitlucksman.arivazhagan@fssa.freshworks.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById("formNote").textContent =
    "Opening your email application...";
  window.location.href = mailto;
});

const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light")
    ? "🌙"
    : "☀️";
});

const focusItems = [
  "Full-stack development",
  "Python and FastAPI",
  "JavaScript projects",
  "Problem solving",
];
let focusIndex = 0;
setInterval(() => {
  focusIndex = (focusIndex + 1) % focusItems.length;
  document.getElementById("typingText").textContent = focusItems[focusIndex];
}, 2400);

const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project");

filterButtons.forEach((button) =>
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projects.forEach((project) => {
      project.hidden = filter !== "all" && project.dataset.category !== filter;
    });
  }),
);

const projectInfo = {
  nutrifit: {
    title: "NutriFit — Smart Food & Fitness Planner",
    description:
      "A dynamic web application concept connecting lifestyle-based food guidance and fitness programmes with support from nutrition and fitness professionals. Planned modules include customer profiles, professional dashboards, appointments and progress tracking.",
    tags: [
      "In progress",
      "Python FastAPI",
      "PostgreSQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  sports: {
    title: "Lucksman's Sports Academy",
    description:
      "A static multi-page website for a sports academy. It presents academy information, programmes for different age groups, training details and a registration/contact experience.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive layout"],
  },
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTags = document.getElementById("modalTags");

document.querySelectorAll(".detail-btn").forEach((button) =>
  button.addEventListener("click", () => {
    const item = projectInfo[button.dataset.project];
    modalTitle.textContent = item.title;
    modalDescription.textContent = item.description;
    modalTags.innerHTML = "";
    item.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      modalTags.appendChild(span);
    });
    modal.classList.add("open");
    document.getElementById("modalClose").focus();
  }),
);

const closeModal = () => modal.classList.remove("open");
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

const progress = document.getElementById("topProgress");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  backTop.classList.toggle("show", window.scrollY > 450);
});

backTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);

const revealTargets = document.querySelectorAll(
  "section .section-head, .panel, .skill-card, .project, .step, .contact-box, .faq-item",
);
revealTargets.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.12 },
  );
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("visible"));
}
