function revealSections() {
    let sections = document.querySelectorAll("section");

    sections.forEach(sec => {
        let top = sec.getBoundingClientRect().top;
        let windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            sec.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);
