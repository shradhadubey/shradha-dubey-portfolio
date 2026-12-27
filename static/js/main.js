document.addEventListener("DOMContentLoaded", () => {
    // Set the current navigation link.
    const currentPath = window.location.pathname;

    document.querySelectorAll(".nav-link").forEach(link => {
        const linkPath = new URL(link.href).pathname;

        if (linkPath === currentPath) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    // Reveal sections as they enter the viewport.
    const sections = document.querySelectorAll(".section");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        sections.forEach(section => observer.observe(section));
    } else {
        sections.forEach(section => section.classList.add("visible"));
    }
});