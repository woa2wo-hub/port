// ========================================
// Full Page Scroll
// ========================================
let isScrolling = false;
let currentSection = 0;
const sections = document.querySelectorAll('section');

function scrollToSection(index) {
    if (index < 0 || index >= sections.length) return;
    
    isScrolling = true;
    currentSection = index;
    
    sections[index].scrollIntoView({
        behavior: 'smooth'
    });
    
    setTimeout(() => {
        isScrolling = false;
    }, 1000);
}

window.addEventListener('wheel', (e) => {
    if (isScrolling) return;
    
    if (e.deltaY > 0) {
        // Scroll down
        if (currentSection < sections.length - 1) {
            scrollToSection(currentSection + 1);
        }
    } else {
        // Scroll up
        if (currentSection > 0) {
            scrollToSection(currentSection - 1);
        }
    }
}, { passive: false });

// Update current section on scroll
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (isScrolling) return;
    
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        const scrollPosition = window.pageYOffset + window.innerHeight / 2;
        
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSection = index;
            }
        });
    }, 100);
});

// ========================================
// Theme Toggle - Day/Night Match Mode
// ========================================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const toggleIcon = themeToggle.querySelector('.toggle-icon');

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);
updateToggleIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateToggleIcon(newTheme);
});

function updateToggleIcon(theme) {
    toggleIcon.textContent = theme === 'light' ? '🌙' : '☀️';
}

// ========================================
// Current Date Display on Scoreboard
// ========================================
const dateElement = document.getElementById('currentDate');
const now = new Date();
const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
const formattedDate = now.toLocaleDateString('ko-KR', options);
dateElement.textContent = formattedDate.toUpperCase();

// ========================================
// Navigation - Active Link on Scroll
// ========================================
const navLinks = document.querySelectorAll('.nav-link');

function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;
    const allSections = document.querySelectorAll('section[id]');

    allSections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavOnScroll);

// ========================================
// Mobile Menu Toggle
// ========================================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.querySelector('.nav-menu');

mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        navMenu.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        
        // Full page scroll to section
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const targetIndex = Array.from(sections).indexOf(targetSection);
            if (targetIndex !== -1) {
                scrollToSection(targetIndex);
            }
        }
    });
});

// ========================================
// Work Filters - Categories
// ========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const workItems = document.querySelectorAll('.work-item-link');

// Set default filter to 'main' on page load
window.addEventListener('DOMContentLoaded', () => {
    filterWork('main');
    // Set active class on main filter button
    filterButtons.forEach(btn => {
        if (btn.getAttribute('data-filter') === 'main') {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterValue = button.getAttribute('data-filter');
        
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter work items
        filterWork(filterValue);
    });
});

function filterWork(category) {
    workItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.classList.remove('hidden');
            item.style.display = 'block';
            // Add fade-in animation
            item.style.animation = 'fadeInUp 0.6s ease forwards';
        } else {
            item.classList.add('hidden');
            item.style.display = 'none';
        }
    });
}

// ========================================
// Skill Bars Animation on Scroll
// ========================================
const skillBars = document.querySelectorAll('.skill-progress');
let skillsAnimated = false;

function animateSkills() {
    const aboutSection = document.getElementById('about');
    const sectionTop = aboutSection.offsetTop;
    const sectionHeight = aboutSection.offsetHeight;
    const scrollPosition = window.pageYOffset + window.innerHeight;

    if (scrollPosition > sectionTop + sectionHeight / 3 && !skillsAnimated) {
        skillBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress + '%';
        });
        skillsAnimated = true;
    }
}

window.addEventListener('scroll', animateSkills);

// ========================================
// Scroll Animations - Fade In on Scroll
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all work items and sections
document.querySelectorAll('.work-item, .section-header, .about-content, .contact-content').forEach(el => {
    observer.observe(el);
});

// ========================================
// Form Submission Handler
// ========================================
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Here you would typically send the form data to a server
    // For now, we'll just show an alert
    alert(`메시지가 전송되었습니다!\n\n이름: ${name}\n이메일: ${email}\n메시지: ${message}`);
    
    // Reset form
    contactForm.reset();
});

// ========================================
// Console Welcome Message
// ========================================
console.log('%c🏆 TODAY\'S MATCH 🏆', 'font-size: 24px; font-weight: bold; color: #00ff88; text-shadow: 0 0 10px #00ff88;');
console.log('%cPortfolio by 경기 KYUNG GI', 'font-size: 16px; color: #ffffff;');
console.log('%cEVERYDAY IS A NEW DAY', 'font-size: 14px; color: #00ff88;');

// ========================================
// Add Loading Animation
// ========================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ========================================
// CTA Button Full Page Scroll
// ========================================
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = ctaButton.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const targetIndex = Array.from(sections).indexOf(targetSection);
            if (targetIndex !== -1) {
                scrollToSection(targetIndex);
            }
        }
    });
}
