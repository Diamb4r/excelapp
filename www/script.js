// Script extrait de index.html

// Bouton pour remonter en haut
const scrollTop = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTop.classList.add('visible');
    } else {
        scrollTop.classList.remove('visible');
    }
});
scrollTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
// Animation des chapitres au défilement
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);
document.querySelectorAll('.chapter').forEach(chapter => {
    chapter.style.opacity = '0';
    chapter.style.transform = 'translateY(20px)';
    chapter.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(chapter);
});
