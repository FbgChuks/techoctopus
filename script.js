// Header scroll
window.addEventListener('scroll', () => {
    document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50);
});

// Create particles
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 3 + 4}s infinite ease-in-out`;
        particle.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(particle);
    }
}
createParticles();

// Reviews
const reviews = [
    {
        name: "Adebayo Johnson",
        location: "Lagos, Nigeria",
        avatar: "AJ",
        rating: 5,
        text: "Outstanding work! Tech Octopus created a fantastic e-commerce platform for our business. The design is modern and the functionality is perfect. Our online sales have increased by 400% since launch!"
    },
    {
        name: "Sarah Mitchell",
        location: "Toronto, Canada",
        avatar: "SM",
        rating: 5,
        text: "Exceptional service and expertise. They took our complex requirements and turned them into a beautiful, functional website. The team was professional throughout the entire project."
    },
    {
        name: "Michael Roberts",
        location: "New York, USA",
        avatar: "MR",
        rating: 5,
        text: "Tech Octopus transformed our online presence completely. Their attention to detail and professional approach exceeded our expectations. The website they built has increased our leads by 300%!"
    },
    {
        name: "Klaus Mueller",
        location: "Berlin, Germany",
        avatar: "KM",
        rating: 5,
        text: "Incredible team! They developed a custom web application that perfectly handles our inventory management. Great technical skills and excellent communication throughout the project."
    },
    {
        name: "James Wilson",
        location: "London, UK",
        avatar: "JW",
        rating: 5,
        text: "Professional, creative, and reliable. Tech Octopus helped us launch our fintech platform with advanced security features. The user interface is intuitive and performs flawlessly."
    },
    {
        name: "Ngozi Eze",
        location: "Lagos, Nigeria",
        avatar: "NE",
        rating: 5,
        text: "Tech Octopus built our e-commerce platform and the results have been phenomenal. Our sales increased by 350% in just 3 months. Highly recommended!"
    },
    {
        name: "Raj Patel",
        location: "Mumbai, India",
        avatar: "RP",
        rating: 5,
        text: "The scalable architecture they designed handles our traffic spikes without issues. Perfect for our growing e-commerce business. Truly exceptional work!"
    },
    {
        name: "Sophie Laurent",
        location: "Paris, France",
        avatar: "SL",
        rating: 5,
        text: "Our luxury brand's website reflects exactly the premium experience we wanted. The image loading animations are particularly stunning."
    }
];

let currentReview = 0;
const reviewContainer = document.getElementById('reviewContainer');
const reviewIndicators = document.getElementById('reviewIndicators');
let reviewInterval;

// Create indicators
reviews.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.className = `indicator ${i === 0 ? 'active' : ''}`;
    btn.onclick = () => showReview(i);
    reviewIndicators.appendChild(btn);
});

function showReview(index) {
    currentReview = index;
    const review = reviews[index];
    
    document.querySelectorAll('.indicator').forEach((ind, i) => {
        ind.classList.toggle('active', i === index);
    });

    reviewContainer.innerHTML = `
        <div class="review-card active">
            <div class="review-quote"><i class="fas fa-quote-left"></i></div>
            <div class="review-stars">${'<i class="fas fa-star"></i>'.repeat(5)}</div>
            <p class="review-text">"${review.text}"</p>
            <div class="review-author">
                <div class="review-avatar">${review.avatar}</div>
                <div class="review-author-info">
                    <h4>${review.name}</h4>
                    <span>${review.location}</span>
                </div>
            </div>
        </div>
    `;
}

showReview(0);

function autoRotate() {
    reviewInterval = setInterval(() => {
        currentReview = (currentReview + 1) % reviews.length;
        showReview(currentReview);
    }, 5000);
}
autoRotate();

reviewContainer.addEventListener('mouseenter', () => clearInterval(reviewInterval));
reviewContainer.addEventListener('mouseleave', autoRotate);

document.querySelector('.review-nav.prev').onclick = () => {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length;
    showReview(currentReview);
};

document.querySelector('.review-nav.next').onclick = () => {
    currentReview = (currentReview + 1) % reviews.length;
    showReview(currentReview);
};

// Contact form
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    window.location.href = `mailto:cogbonna9991@gmail.com?subject=Message from ${name}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    e.target.reset();
});