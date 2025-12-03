// Hiệu ứng fade khi cuộn
const sections = document.querySelectorAll(".fade-in-up");

window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        let rect = sec.getBoundingClientRect().top;
        let height = window.innerHeight;

        if (rect < height - 100) {
            sec.style.animationPlayState = "running";
        }
    });
});
