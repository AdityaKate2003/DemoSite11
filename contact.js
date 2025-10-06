document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const socialBubbles = document.querySelectorAll('.social-bubble');

    socialBubbles.forEach(bubble => {
        bubble.addEventListener('mouseenter', () => {
            playSound('hover');
        });
        
        bubble.addEventListener('click', (e) => {
            e.preventDefault();
            playSound('click');
        });
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('parentName');
        
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';
        
        playSound('correct');
        
        setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'block';
            formSuccess.style.display = 'none';
        }, 3000);
    });

    const teacherCards = document.querySelectorAll('.teacher-card');
    teacherCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            playSound('hover');
        });
    });
});
