
function showPage(pageId, clickedButton) {
    // Hide all screens
    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected screen
    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    // Update navigation buttons
    const navButtons = document.querySelectorAll(".nav-btn");

    navButtons.forEach(button => {
        button.classList.remove("active");
    });

    // Highlight selected navigation button
    if (clickedButton) {
        clickedButton.classList.add("active");
    } else {
        navButtons.forEach(button => {
            if (button.textContent.trim().toLowerCase() === pageId) {
                button.classList.add("active");
            }
        });
    }

    // Update browser history
    if (location.hash !== "#" + pageId) {
        history.pushState({ page: pageId }, "", "#" + pageId);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Support browser back and forward buttons
window.addEventListener("popstate", () => {
    const pageId = location.hash.replace("#", "") || "home";
    showPage(pageId);
});

// Open the correct screen when the website loads
window.addEventListener("DOMContentLoaded", () => {
    const pageId = location.hash.replace("#", "") || "home";
    showPage(pageId);
});
