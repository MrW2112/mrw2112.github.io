document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  const copyButton = document.querySelector(".contact-copy");
  const statusEl = document.getElementById("copy-status");
  if (copyButton && statusEl) {
    copyButton.addEventListener("click", async () => {
      const address = copyButton.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(address);
        statusEl.textContent = `Copied ${address} to clipboard.`;
      } catch {
        statusEl.textContent = `Contact email: ${address}`;
      }
    });
  }

  const navLinks = Array.from(document.querySelectorAll("nav a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }
});
