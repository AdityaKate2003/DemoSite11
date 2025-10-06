const stories = [
    {
        title: 'The Clever Fox 🦊',
        pages: [
            { text: 'Once upon a time, there was a clever fox who lived in the forest.', illustration: '🦊🌲' },
            { text: 'One day, the fox found a big basket of apples under a tree.', illustration: '🦊🍎🧺' },
            { text: 'The fox wanted to eat all the apples, but then saw a hungry rabbit.', illustration: '🦊🐰' },
            { text: 'The clever fox decided to share the apples with the rabbit.', illustration: '🦊🐰🍎❤️' },
            { text: 'They became best friends and shared everything from that day on!', illustration: '🦊🐰🌟' }
        ]
    },
    {
        title: "Bunny's Garden 🐰",
        pages: [
            { text: 'Bunny loved to plant flowers in her little garden.', illustration: '🐰🌷' },
            { text: 'She planted seeds every morning and watered them with care.', illustration: '🐰💧🌱' },
            { text: 'Soon, beautiful flowers started to bloom everywhere!', illustration: '🐰🌸🌺🌼' },
            { text: 'Butterflies and bees came to visit her colorful garden.', illustration: '🐰🦋🐝🌻' },
            { text: 'Bunny was happy to share her garden with all her friends!', illustration: '🐰🌈🌷😊' }
        ]
    },
    {
        title: 'Star Friends 🌟',
        pages: [
            { text: 'High up in the night sky, there were two little stars.', illustration: '🌟✨' },
            { text: 'One star was bright yellow, and the other was sparkly white.', illustration: '⭐💫' },
            { text: 'They loved to twinkle and dance together every night.', illustration: '🌟💃✨' },
            { text: 'The moon would smile watching them play in the sky.', illustration: '🌙🌟😊' },
            { text: 'And children on Earth would make wishes upon them!', illustration: '🌟👧👦💭' }
        ]
    }
];

let currentStory = null;
let currentPage = 0;
let speechSynthesis = window.speechSynthesis;
let currentUtterance = null;

document.addEventListener('DOMContentLoaded', () => {
    const storyCards = document.querySelectorAll('.story-card');
    const storyReader = document.getElementById('storyReader');
    const closeStory = document.querySelector('.close-story');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    const readAloudBtn = document.getElementById('readAloudBtn');
    const stopReadingBtn = document.getElementById('stopReadingBtn');

    storyCards.forEach(card => {
        card.addEventListener('click', () => {
            const storyIndex = parseInt(card.dataset.story);
            openStory(storyIndex);
            playSound('click');
        });

        card.addEventListener('mouseenter', () => {
            playSound('hover');
        });
    });

    closeStory.addEventListener('click', () => {
        storyReader.classList.remove('active');
        stopReading();
    });

    storyReader.addEventListener('click', (e) => {
        if (e.target === storyReader) {
            storyReader.classList.remove('active');
            stopReading();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            displayPage();
            playSound('click');
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentPage < currentStory.pages.length - 1) {
            currentPage++;
            displayPage();
            playSound('click');
        }
    });

    readAloudBtn.addEventListener('click', () => {
        readAloud();
    });

    stopReadingBtn.addEventListener('click', () => {
        stopReading();
    });
});

function openStory(storyIndex) {
    currentStory = stories[storyIndex];
    currentPage = 0;
    displayPage();
    document.getElementById('storyReader').classList.add('active');
}

function displayPage() {
    const page = currentStory.pages[currentPage];
    document.getElementById('storyTitle').textContent = currentStory.title;
    document.getElementById('storyIllustration').textContent = page.illustration;
    document.getElementById('storyText').textContent = page.text;
    document.getElementById('pageIndicator').textContent = `Page ${currentPage + 1} of ${currentStory.pages.length}`;

    document.getElementById('prevPage').disabled = currentPage === 0;
    document.getElementById('nextPage').disabled = currentPage === currentStory.pages.length - 1;
}

function readAloud() {
    if (speechSynthesis.speaking) {
        stopReading();
    }

    const page = currentStory.pages[currentPage];
    currentUtterance = new SpeechSynthesisUtterance(page.text);
    currentUtterance.rate = 0.8;
    currentUtterance.pitch = 1.2;
    currentUtterance.volume = 1;

    currentUtterance.onstart = () => {
        document.getElementById('readAloudBtn').style.display = 'none';
        document.getElementById('stopReadingBtn').style.display = 'inline-block';
    };

    currentUtterance.onend = () => {
        document.getElementById('readAloudBtn').style.display = 'inline-block';
        document.getElementById('stopReadingBtn').style.display = 'none';
    };

    speechSynthesis.speak(currentUtterance);
}

function stopReading() {
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }
    document.getElementById('readAloudBtn').style.display = 'inline-block';
    document.getElementById('stopReadingBtn').style.display = 'none';
}
