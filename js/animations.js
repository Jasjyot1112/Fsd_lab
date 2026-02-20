// This file handles animations such as typing effects on the homepage and scroll reveal animations for different sections as the user scrolls down the page.

document.addEventListener('DOMContentLoaded', () => {
    // Typing effect for the homepage
    const typingEffect = (element, text, delay) => {
        let index = 0;
        const type = () => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, delay);
            }
        };
        type();
    };

    const typingElement = document.querySelector('.typing-effect');
    if (typingElement) {
        typingEffect(typingElement, 'Welcome to My Portfolio', 100);
    }

    // Scroll reveal animations
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
});