// Smooth navbar on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            // For home section, scroll to top
            if (targetId === '#home') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else {
                // For other sections, scroll to exact position below navbar
                const navbarHeight = 90; // Fixed navbar height
                const offsetTop = target.offsetTop - navbarHeight;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe all reveal elements
document.querySelectorAll('.reveal').forEach(element => {
    observer.observe(element);
});

// Counter animation for metrics
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const label = element.parentElement.querySelector('.metric-label').textContent;
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            // Don't add + while counting
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            // Add + only if NOT "Internships"
            if (label === 'Internships') {
                element.textContent = target;
            } else {
                element.textContent = target + '+';
            }
        }
    };
    
    updateCounter();
}

// Observe metric values
const metricObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            metricObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.metric-value').forEach(metric => {
    metricObserver.observe(metric);
});

// Form handling - removed (no longer needed)

// Parallax effect on scroll - removed to fix overlap issue
let ticking = false;

function updateParallax() {
    // Parallax effect removed to prevent text overlap
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

// Add hover effect to work items
document.querySelectorAll('.work-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.borderColor = 'var(--accent)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.borderColor = 'var(--border-color)';
    });
});

// Active nav link on scroll
function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// Lazy load images if any
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Performance optimization
const throttle = (func, delay) => {
    let lastCall = 0;
    return function (...args) {
        const now = new Date().getTime();
        if (now - lastCall < delay) {
            return;
        }
        lastCall = now;
        return func(...args);
    };
};

// Apply throttling to resize events
window.addEventListener('resize', throttle(() => {
    // Handle resize if needed
}, 200));

// Add stagger animation to expertise cards
const expertiseCards = document.querySelectorAll('.expertise-card');
expertiseCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// Add entrance animations
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Cursor follow effect for larger screens
if (window.innerWidth > 1024) {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        const speed = 0.15;
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;
        
        const bgAnimation = document.querySelector('.bg-animation');
        if (bgAnimation) {
            const xPercent = (cursorX / window.innerWidth) * 100;
            const yPercent = (cursorY / window.innerHeight) * 100;
            bgAnimation.style.background = `
                radial-gradient(circle at ${xPercent}% ${yPercent}%, rgba(255, 215, 0, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 20% 50%, rgba(255, 215, 0, 0.03) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(255, 215, 0, 0.03) 0%, transparent 50%),
                var(--bg-primary)
            `;
        }
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
}

// Add scroll progress indicator - removed
// createScrollProgress();

// Add focus visible polyfill for accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Preload critical resources
const preloadResources = () => {
    // Add any critical resources to preload
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                // Preload section content
            }
        });
    });
};

preloadResources();

// Console signature
console.log(
    '%c Professional Portfolio ',
    'background: #FFD700; color: #000; font-size: 16px; padding: 10px 20px; font-weight: bold;'
);

console.log(
    '%c Built with precision and attention to detail ',
    'color: #FFD700; font-size: 12px; padding: 5px;'
);
