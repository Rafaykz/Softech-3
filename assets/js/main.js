document.addEventListener("DOMContentLoaded", () => {
  const yearElements = document.querySelectorAll(".current-year");

  yearElements.forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const demoForms = document.querySelectorAll("form[data-demo-form]");

  demoForms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const alertBox = form.querySelector(".form-alert");

      if (alertBox) {
        alertBox.classList.remove("d-none");
        alertBox.textContent = "Thanks! Your request has been received.";
      }
    });
  });
});

// Progressive scroll reveal; existing forms and navigation are unchanged.
document.addEventListener("DOMContentLoaded", () => {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".service-card, .plan-card, .pricing-card, .contact-card, .section-title, .split-img, .stats, .cta").forEach(el => {
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.classList.add("reveal-pending");
      observer.observe(el);
    }
  });
});
