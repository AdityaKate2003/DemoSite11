const lessonsData = {
    alphabets: {
        title: 'Learn the Alphabet!',
        items: [
            { letter: 'A', word: 'Apple', emoji: '🍎' },
            { letter: 'B', word: 'Ball', emoji: '⚽' },
            { letter: 'C', word: 'Cat', emoji: '🐱' },
            { letter: 'D', word: 'Dog', emoji: '🐕' },
            { letter: 'E', word: 'Elephant', emoji: '🐘' },
            { letter: 'F', word: 'Fish', emoji: '🐟' },
            { letter: 'G', word: 'Grapes', emoji: '🍇' },
            { letter: 'H', word: 'House', emoji: '🏠' }
        ]
    },
    numbers: {
        title: 'Count with Numbers!',
        items: [
            { number: '1', word: 'One', emoji: '1️⃣' },
            { number: '2', word: 'Two', emoji: '2️⃣' },
            { number: '3', word: 'Three', emoji: '3️⃣' },
            { number: '4', word: 'Four', emoji: '4️⃣' },
            { number: '5', word: 'Five', emoji: '5️⃣' },
            { number: '6', word: 'Six', emoji: '6️⃣' },
            { number: '7', word: 'Seven', emoji: '7️⃣' },
            { number: '8', word: 'Eight', emoji: '8️⃣' }
        ]
    },
    animals: {
        title: 'Meet the Animals!',
        items: [
            { name: 'Lion', sound: 'Roar!', emoji: '🦁' },
            { name: 'Monkey', sound: 'Ooh ooh!', emoji: '🐵' },
            { name: 'Elephant', sound: 'Trumpet!', emoji: '🐘' },
            { name: 'Bird', sound: 'Tweet!', emoji: '🐦' },
            { name: 'Cow', sound: 'Moo!', emoji: '🐄' },
            { name: 'Frog', sound: 'Ribbit!', emoji: '🐸' }
        ]
    },
    colors: {
        title: 'Learn the Colors!',
        items: [
            { name: 'Red', hex: '#FF0000', emoji: '🔴' },
            { name: 'Blue', hex: '#0000FF', emoji: '🔵' },
            { name: 'Yellow', hex: '#FFFF00', emoji: '🟡' },
            { name: 'Green', hex: '#00FF00', emoji: '🟢' },
            { name: 'Orange', hex: '#FFA500', emoji: '🟠' },
            { name: 'Purple', hex: '#800080', emoji: '🟣' }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const lessonCards = document.querySelectorAll('.lesson-card');
    const modal = document.getElementById('lessonModal');
    const closeModal = document.querySelector('.close-modal');
    const lessonContent = document.getElementById('lessonContent');

    lessonCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            displayLesson(category);
            playSound('click');
        });

        card.addEventListener('mouseenter', () => {
            playSound('hover');
        });
    });

    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    function displayLesson(category) {
        const lesson = lessonsData[category];
        let html = `<h2 style="font-family: 'Fredoka One', cursive; color: #FF6B6B; text-align: center; margin-bottom: 2rem;">${lesson.title}</h2>`;
        html += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1.5rem;">';

        lesson.items.forEach((item, index) => {
            const key = Object.keys(item)[0];
            const value = item[key];
            html += `
                <div class="lesson-item" data-index="${index}" style="
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    padding: 1.5rem;
                    border-radius: 15px;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    color: white;
                ">
                    <div style="font-size: 4rem; margin-bottom: 0.5rem;">${item.emoji}</div>
                    <div style="font-size: 2rem; font-weight: bold; font-family: 'Fredoka One', cursive;">${value}</div>
                    ${item.word ? `<div style="font-size: 1.2rem; margin-top: 0.5rem;">${item.word}</div>` : ''}
                    ${item.sound ? `<div style="font-size: 1.2rem; margin-top: 0.5rem;">${item.sound}</div>` : ''}
                </div>
            `;
        });

        html += '</div>';
        lessonContent.innerHTML = html;
        modal.classList.add('active');

        const lessonItems = lessonContent.querySelectorAll('.lesson-item');
        lessonItems.forEach(item => {
            item.addEventListener('click', () => {
                item.style.transform = 'scale(1.1) rotate(5deg)';
                playSound('correct');
                setTimeout(() => {
                    item.style.transform = 'scale(1)';
                }, 300);
            });

            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateY(-5px)';
            });

            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0)';
            });
        });
    }
});
