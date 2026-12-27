document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.classList.add("js-enabled");

    // Active navigation item.
    const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
    document.querySelectorAll(".nav-link").forEach(link => {
        const linkPath = new URL(link.href, window.location.origin).pathname.replace(/\/$/, "") || "/";
        if (linkPath === currentPath) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    // Reveal content only after JS is ready; no-JS users still see all content.
    const revealItems = document.querySelectorAll(".reveal, .section");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.10 });
        revealItems.forEach(item => {
            item.classList.add("reveal");
            observer.observe(item);
        });
    } else {
        revealItems.forEach(item => item.classList.add("visible"));
    }

    // Expand/collapse skill groups.
    document.querySelectorAll("[data-skill-toggle]").forEach(button => {
        button.addEventListener("click", () => {
            const panel = document.getElementById(button.getAttribute("aria-controls"));
            const expanded = button.getAttribute("aria-expanded") === "true";
            button.setAttribute("aria-expanded", String(!expanded));
            if (panel) panel.hidden = expanded;
        });
    });

    // Search and category filtering for the projects page.
    const search = document.querySelector("[data-project-search]");
    const filterButtons = [...document.querySelectorAll("[data-project-filter]")];
    const projectCards = [...document.querySelectorAll("[data-project-card]")];
    const noResults = document.querySelector("[data-no-projects]");
    let activeCategory = "all";

    const filterProjects = () => {
        const term = (search?.value || "").trim().toLowerCase();
        let visibleCount = 0;
        projectCards.forEach(card => {
            const category = (card.dataset.category || "").toLowerCase();
            const haystack = (card.dataset.search || card.textContent).toLowerCase();
            const matchesCategory = activeCategory === "all" || category === activeCategory;
            const matchesSearch = !term || haystack.includes(term);
            const visible = matchesCategory && matchesSearch;
            card.hidden = !visible;
            if (visible) visibleCount += 1;
        });
        if (noResults) noResults.style.display = visibleCount ? "none" : "block";
    };

    search?.addEventListener("input", filterProjects);
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            activeCategory = (button.dataset.projectFilter || "all").toLowerCase();
            filterButtons.forEach(item => {
                const selected = item === button;
                item.classList.toggle("active", selected);
                item.setAttribute("aria-pressed", String(selected));
            });
            filterProjects();
        });
    });

    // Copy email address.
    document.querySelectorAll("[data-copy-email]").forEach(button => {
        button.addEventListener("click", async () => {
            const email = button.dataset.copyEmail;
            if (!email) return;
            const original = button.textContent;
            try {
                await navigator.clipboard.writeText(email);
                button.textContent = "Copied";
            } catch {
                button.textContent = email;
            }
            window.setTimeout(() => { button.textContent = original; }, 1800);
        });
    });
});