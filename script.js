// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animated Statistics Counter
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    };

    updateCounter();
}

// Intersection Observer for counters
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            animateCounter(entry.target);
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-number').forEach(counter => {
    counterObserver.observe(counter);
});

// Stories Data (In-memory storage)
let stories = [
    {
        name: "Sarah M.",
        content: "Education changed my life. When I was 14, my family wanted me to marry, but with community support and access to resources, I continued school. Now I'm a teacher helping other girls.",
        date: "March 15, 2025"
    },
    {
        name: "Community Leader James",
        content: "In our village, we started dialogue sessions with parents about the dangers of early marriage. We've seen a 60% reduction in child marriages over the past two years.",
        date: "February 28, 2025"
    },
    {
        name: "Anonymous",
        content: "I was married at 15 and became pregnant immediately. The physical and emotional pain was unbearable. I want to help ensure no other girl goes through what I did.",
        date: "January 20, 2025"
    }
];

// Display Stories
function displayStories() {
    const container = document.getElementById('storiesContainer');
    container.innerHTML = '';
    
    stories.forEach(story => {
        const storyCard = document.createElement('div');
        storyCard.className = 'story-card';
        storyCard.innerHTML = `
            <h3>${story.name}</h3>
            <p>${story.content}</p>
            <div class="story-date">${story.date}</div>
        `;
        container.appendChild(storyCard);
    });
}

// Initialize stories display
displayStories();

// Modal Functionality
const modal = document.getElementById('storyModal');
const addStoryBtn = document.getElementById('addStoryBtn');
const closeBtn = document.querySelector('.close');
const storyForm = document.getElementById('storyForm');

addStoryBtn.addEventListener('click', () => {
    modal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Handle Story Submission
storyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('storyName').value;
    const content = document.getElementById('storyContent').value;
    
    const newStory = {
        name: name || 'Anonymous',
        content: content,
        date: new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        })
    };
    
    stories.unshift(newStory);
    displayStories();
    
    // Reset form and close modal
    storyForm.reset();
    modal.style.display = 'none';
    
    // Show success message
    alert('Thank you for sharing your story! Your voice matters in creating change.');
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Here you would typically send the data to a server
    console.log('Form submitted:', formData);
    
    // Show success message
    alert('Thank you for reaching out! We will get back to you soon.');
    
    // Reset form
    contactForm.reset();
});

// Navbar Background Change on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(26, 26, 46, 1)';
    } else {
        navbar.style.background = 'rgba(26, 26, 46, 0.95)';
    }
});

// Add animation to cards on scroll
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px'
});

// Observe all cards for animation
document.querySelectorAll('.stat-card, .about-card, .story-card, .resource-card, .action-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    cardObserver.observe(card);
});

// Action Button Handlers
document.querySelectorAll('.action-card .btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const actionType = e.target.closest('.action-card').querySelector('h3').textContent;
        alert(`Thank you for your interest in: ${actionType}\n\nThis would typically connect you to the relevant resources or registration forms.`);
    });
});

// Social Share Functionality
document.querySelectorAll('.action-card .btn').forEach((btn, index) => {
    if (index === 0) { // Share Now button
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const shareText = 'Join me in raising awareness about child marriage and early pregnancies. Every child deserves a childhood! #EndChildMarriage';
            
            if (navigator.share) {
                navigator.share({
                    title: 'End Child Marriage',
                    text: shareText,
                    url: window.location.href
                }).catch(err => console.log('Error sharing:', err));
            } else {
                // Fallback for browsers that don't support Web Share API
                const tempInput = document.createElement('input');
                tempInput.value = shareText + ' ' + window.location.href;
                document.body.appendChild(tempInput);
                tempInput.select();
                document.execCommand('copy');
                document.body.removeChild(tempInput);
                alert('Share message copied to clipboard!');
            }
        });
    }
});

// Add scroll progress indicator
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    z-index: 9999;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Add hover effect to resource links
document.querySelectorAll('.resource-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        alert('This would download or redirect to educational resources. In a live site, these would be actual downloadable PDFs and resource pages.');
    });
});

// Emergency Help Button (always accessible)
const emergencyBtn = document.createElement('button');
emergencyBtn.innerHTML = '🆘 Need Help?';
emergencyBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 15px 25px;
    background: #dc3545;
    color: white;
    border: none;
    border-radius: 50px;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(220, 53, 69, 0.4);
    z-index: 1000;
    transition: all 0.3s ease;
`;

emergencyBtn.addEventListener('mouseenter', () => {
    emergencyBtn.style.transform = 'scale(1.1)';
    emergencyBtn.style.boxShadow = '0 6px 20px rgba(220, 53, 69, 0.6)';
});

emergencyBtn.addEventListener('mouseleave', () => {
    emergencyBtn.style.transform = 'scale(1)';
    emergencyBtn.style.boxShadow = '0 4px 15px rgba(220, 53, 69, 0.4)';
});

emergencyBtn.addEventListener('click', () => {
    alert('🆘 EMERGENCY HELPLINE\n\n📞 Call: 1-800-HELP-NOW\n📧 Email: emergency@protectchildhood.org\n\nYou are not alone. Help is available 24/7.');
});

document.body.appendChild(emergencyBtn);

console.log('Community Awareness Website Loaded Successfully!');