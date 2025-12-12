// Tailwind CSS Custom Configuration

tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#0ea5a4',
                'primary-dark': '#0b8584',
                'primary-light': 'rgba(14, 165, 164, 0.1)',
                danger: '#ef4444',
                success: '#10b981',
                'text-main': '#0f172a',
                'text-muted': '#64748b',
                'text-light': '#f8fafc',
                'glass-bg': 'rgba(255, 255, 255, 0.75)',
                'glass-border': 'rgba(255, 255, 255, 0.6)',
                'dark-glass-bg': 'rgba(15, 23, 42, 0.75)',
                'dark-glass-border': 'rgba(30, 41, 59, 0.6)',
            },
            fontFamily: {
                inter: ['Inter', 'sans-serif'],
            },
            animation: {
                'scroll': 'scroll 40s linear infinite',
                'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
                'bounce-slow': 'bounce 2s infinite',
                'float': 'float 3s ease-in-out infinite',
            },
            keyframes: {
                scroll: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
                'dark-glass': '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
                'card': '0 10px 40px rgba(0, 0, 0, 0.08)',
                'card-dark': '0 10px 40px rgba(0, 0, 0, 0.2)',
            },
        }
    }
}




// 1. Initialize current year
document.getElementById('currentYear').textContent = new Date().getFullYear();

// 2. Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobileMenuButton');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuButton.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
        icon.className = 'fas fa-bars';
    } else {
        icon.className = 'fas fa-times';
    }
});

// 3. Dark/Light Mode Toggle (Fixed Button)
const themeToggleFixed = document.getElementById('themeToggleFixed');
const themeIconMoonFixed = themeToggleFixed.querySelector('.fa-moon');
const themeIconSunFixed = themeToggleFixed.querySelector('.fa-sun');

// Show fixed button after page loads
setTimeout(() => {
    themeToggleFixed.classList.add('show');
}, 500);

// Check for saved theme or prefer-color-scheme
if (localStorage.getItem('theme') === 'dark' || 
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    themeIconMoonFixed.classList.add('hidden');
    themeIconSunFixed.classList.remove('hidden');
} else {
    document.documentElement.classList.remove('dark');
    themeIconMoonFixed.classList.remove('hidden');
    themeIconSunFixed.classList.add('hidden');
}

themeToggleFixed.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    
    if (document.documentElement.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        themeIconMoonFixed.classList.add('hidden');
        themeIconSunFixed.classList.remove('hidden');
    } else {
        localStorage.setItem('theme', 'light');
        themeIconMoonFixed.classList.remove('hidden');
        themeIconSunFixed.classList.add('hidden');
    }
});

// 4. Enhanced Typewriter with Image Swap
const textData = [
    {
        prefix: "DataSecure : ",
        word: "protège & audite.",
        colorClass: "text-primary",
        image: "assets/images/DS.jpeg"
    },
    {
        prefix: "Votre sécurité, ",
        word: "notre priorité.",
        colorClass: "text-red-500",
        image: "assets/images/SecuPrio.jpeg"
    },
    {
        prefix: "Confiance & ",
        word: "sérénité.",
        colorClass: "text-green-500",
        image: "assets/images/confianceSerenite.png"
    }
];

let dataIndex = 0;
let isDeleting = false;
let txt = '';

const headlineEl = document.getElementById('dynamic-headline');
const heroImgEl = document.getElementById('hero-img');

function typeWriter() {
    const currentItem = textData[dataIndex];
    const fullSentence = currentItem.prefix + currentItem.word;

    if (isDeleting) {
        txt = fullSentence.substring(0, txt.length - 1);
    } else {
        txt = fullSentence.substring(0, txt.length + 1);
    }

    // Render colored HTML
    let htmlContent = txt;
    if (txt.length > currentItem.prefix.length) {
        const prefixPart = txt.substring(0, currentItem.prefix.length);
        const wordPart = txt.substring(currentItem.prefix.length);
        htmlContent = `${prefixPart}<span class="dynamic-word ${currentItem.colorClass}">${wordPart}</span>`;
    }

    headlineEl.innerHTML = htmlContent;

    let speed = 100 - Math.random() * 50;
    if (isDeleting) speed /= 2;

    if (!isDeleting && txt === fullSentence) {
        speed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && txt === '') {
        isDeleting = false;
        dataIndex = (dataIndex + 1) % textData.length;
        speed = 500;
        
        // Swap image
        const nextItem = textData[dataIndex];
        heroImgEl.classList.add('opacity-0');
        
        setTimeout(() => {
            heroImgEl.src = nextItem.image;
            heroImgEl.onload = () => {
                heroImgEl.classList.remove('opacity-0');
            };
        }, 500);
    }

    setTimeout(typeWriter, speed);
}

// Preload images
textData.forEach(item => {
    const img = new Image();
    img.src = item.image;
});

// Start typewriter when DOM is loaded
document.addEventListener('DOMContentLoaded', typeWriter);

// 5. Scroll to Top Button
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 6. Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            
            // Animation spécifique pour les valeurs
            if (entry.target.classList.contains('value-item')) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, 200);
            }
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.animate-fade-in-up, .value-item').forEach(el => {
    observer.observe(el);
});

// 7. Counter Animation for Stats - OPTIMISÉ POUR MOBILE
const counters = [
    { element: document.getElementById('clientsCount'), target: 250, suffix: '' },
    { element: document.getElementById('availabilityCount'), target: 99.9, suffix: '%' },
    { element: document.getElementById('supportCount'), target: 24, suffix: '/7' },
    { element: document.getElementById('expertCount'), target: 15, suffix: '+' }
];

function animateCounter(counter, duration = 2000) {
    let start = 0;
    const increment = counter.target / (duration / 16);
    
    const updateCount = () => {
        start += increment;
        if (start < counter.target) {
            if (counter.target === 99.9) {
                counter.element.textContent = start.toFixed(1) + counter.suffix;
            } else {
                counter.element.textContent = Math.floor(start) + counter.suffix;
            }
            requestAnimationFrame(updateCount);
        } else {
            if (counter.target === 99.9) {
                counter.element.textContent = counter.target.toFixed(1) + counter.suffix;
            } else {
                counter.element.textContent = counter.target + counter.suffix;
            }
        }
    };
    updateCount();
}

// Trigger counter when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            counters.forEach(counter => {
                animateCounter(counter);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('#about');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// 8. Form Submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.textContent = 'Envoi en cours...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success state
        submitBtn.textContent = 'Message envoyé !';
        submitBtn.classList.remove('bg-primary', 'hover:bg-primary-dark');
        submitBtn.classList.add('bg-green-500', 'hover:bg-green-600');
        
        // Reset form
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.classList.remove('bg-green-500', 'hover:bg-green-600');
            submitBtn.classList.add('bg-primary', 'hover:bg-primary-dark');
        }, 3000);
    }, 1500);
});

// 9. Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
            mobileMenuButton.querySelector('i').className = 'fas fa-bars';
            
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// 10. JavaScript pour le comportement des cartes de la section Solutions & Cas d'usage
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.use-case-card');
    
    cards.forEach(card => {
        const drawer = card.querySelector('.drawer-container');
        const arrow = card.querySelector('.arrow-indicator');
        
        // Ouvrir/fermer au clic sur mobile
        card.addEventListener('click', function() {
            if (window.innerWidth < 768) {
                const isOpen = drawer.style.maxHeight && drawer.style.maxHeight !== '0px';
                
                // Fermer toutes les autres cartes
                document.querySelectorAll('.drawer-container').forEach(d => {
                    if (d !== drawer) {
                        d.style.maxHeight = '0';
                        d.parentElement.querySelector('.arrow-indicator').style.transform = 'translateX(-50%)';
                    }
                });
                
                // Ouvrir/fermer cette carte
                if (isOpen) {
                    drawer.style.maxHeight = '0';
                    arrow.style.transform = 'translateX(-50%)';
                } else {
                    drawer.style.maxHeight = drawer.scrollHeight + 'px';
                    arrow.style.transform = 'translateX(-50%) rotate(180deg)';
                }
            }
        });
        
        // Comportement hover sur desktop
        card.addEventListener('mouseenter', function() {
            if (window.innerWidth >= 768) {
                drawer.style.maxHeight = drawer.scrollHeight + 'px';
                arrow.style.transform = 'translateX(-50%) translateY(-4px) rotate(180deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (window.innerWidth >= 768) {
                drawer.style.maxHeight = '0';
                arrow.style.transform = 'translateX(-50%)';
            }
        });
    });
});