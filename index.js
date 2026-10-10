const backToTop = document.querySelector(".back-to-top");
const target = document.querySelector("header");

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            backToTop.style.visibility = "visible";
        }
    });
});

observer.observe(target);