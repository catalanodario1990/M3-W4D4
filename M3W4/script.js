document.querySelectorAll(".scroll-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-target");
        const row = document.getElementById(id);
        row.scrollBy({
            left: btn.classList.contains("left-btn") ? -300 : 300,
            behavior: "smooth"
        });
    });
});