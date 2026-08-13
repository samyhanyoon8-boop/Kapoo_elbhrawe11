function toggleMenu() {
    const nav = document.getElementById("nav");
    nav.classList.toggle("active");
}


// اقفل القائمة بعد الضغط على أي لينك
document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("nav")
            .classList.remove("active");

    });

});


// تأثير ظهور العناصر أثناء النزول
const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


document.querySelectorAll(
    ".section, .skill, .about-item, .social, .mafia"
).forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity .7s ease, transform .7s ease";

    observer.observe(element);

});