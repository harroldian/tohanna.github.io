
// Switch between website pages
function nextPage(pageNumber) {

    // Hide all pages
    const pages = document.querySelectorAll('.page');

    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    document.getElementById('page' + pageNumber)
        .classList.add('active');

    // Scroll back to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Create floating hearts
function createHeart() {

    const heartsContainer = document.getElementById('hearts');

    const heart = document.createElement('span');

    heart.classList.add('heart');
    heart.innerHTML = '♡';

    // Random horizontal position
    heart.style.left = Math.random() * 100 + 'vw';

    // Random size
    heart.style.fontSize = (12 + Math.random() * 20) + 'px';

    // Random animation duration
    heart.style.animationDuration = (5 + Math.random() * 5) + 's';

    heartsContainer.appendChild(heart);

    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 10000);
}

// Generate hearts continuously
setInterval(createHeart, 700);
