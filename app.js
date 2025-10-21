// IT Infrastructure Optimization Plan - Web 3.0 Interactive Features

class ITOptimizationApp {
    constructor() {
        this.particles = [];
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupScrollEffects();
        this.setupMobileMenu();
        this.setupActiveNavigation();
        this.setupAnimations();
        this.setupParticleSystem();
        this.setupGlassmorphismEffects();
        this.setupBrandCardInteractions();
    }

    // Setup smooth scrolling navigation
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.scrollToSection(targetId);
                
                // Close mobile menu if open
                this.closeMobileMenu();
            });
        });
    }

    // Smooth scroll to section with offset for fixed navbar
    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const sectionTop = section.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: sectionTop,
                behavior: 'smooth'
            });
        }
    }

    // Setup scroll effects with Web 3.0 enhancements
    setupScrollEffects() {
        // Enhanced navbar with glassmorphism
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            const scrolled = window.pageYOffset;
            
            if (scrolled > 50) {
                navbar.style.background = 'rgba(10, 10, 15, 0.9)';
                navbar.style.backdropFilter = 'blur(25px) saturate(200%)';
                navbar.style.borderBottom = '1px solid rgba(139, 92, 246, 0.5)';
                navbar.style.boxShadow = '0 4px 30px rgba(139, 92, 246, 0.2)';
            } else {
                navbar.style.background = 'rgba(10, 10, 15, 0.8)';
                navbar.style.backdropFilter = 'blur(20px) saturate(180%)';
                navbar.style.borderBottom = '1px solid rgba(139, 92, 246, 0.3)';
                navbar.style.boxShadow = 'none';
            }
        });

        // Parallax scrolling for hero section
        this.setupParallaxScrolling();
        
        // Setup scroll animations
        this.setupScrollAnimations();
    }

    // Setup advanced scroll animations with Web 3.0 effects
    setupScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.info-box, .solution-box, .problem-box, .result-box, .recommendation-box, ' +
            '.feature-card, .benefit-card, .checklist-item, .brand-card, .glass-card'
        );
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                    entry.target.classList.add('animate-in');
                    
                    // Add shimmer effect on reveal
                    this.addShimmerEffect(entry.target);
                } else {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(50px) scale(0.95)';
                    entry.target.classList.remove('animate-in');
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -80px 0px'
        });

        // Initially hide elements and set up animation
        animatedElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(50px) scale(0.95)';
            element.style.transition = `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`;
            observer.observe(element);
        });
    }

    // Setup mobile menu toggle
    setupMobileMenu() {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                    this.closeMobileMenu();
                }
            });
        }
    }

    toggleMobileMenu() {
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        
        if (navMenu && navToggle) {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        }
    }

    closeMobileMenu() {
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        
        if (navMenu && navToggle) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }

    // Setup active navigation highlighting
    setupActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPosition = window.pageYOffset + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
    }

    // Setup Web 3.0 animations and effects
    setupAnimations() {
        // Animate section badges with enhanced effects
        const badges = document.querySelectorAll('.section-badge');
        
        const badgeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'badgePulse 2s ease-out';
                    this.createBadgeParticles(entry.target);
                }
            });
        }, { threshold: 0.8 });

        badges.forEach(badge => {
            badgeObserver.observe(badge);
        });

        // Setup gradient text animations
        this.setupGradientAnimations();
        
        // Add enhanced hover effects
        this.setupHoverEffects();
        
        // Setup floating animations
        this.setupFloatingAnimations();
    }

    // Enhanced Web 3.0 hover effects
    setupHoverEffects() {
        // Enhanced ripple effect for CTA button
        const ctaButton = document.querySelector('.cta-button');
        
        if (ctaButton) {
            ctaButton.addEventListener('click', (e) => {
                this.createAdvancedRipple(e, ctaButton);
            });
            
            ctaButton.addEventListener('mouseenter', () => {
                this.createGlowEffect(ctaButton);
            });
        }

        // Enhanced card interactions with glassmorphism
        const cards = document.querySelectorAll(
            '.glass-card, .info-box, .solution-box, .problem-box, .result-box, .recommendation-box'
        );
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
                card.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.4), 0 0 50px rgba(139, 92, 246, 0.3)';
                this.createHoverParticles(e, card);
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
            });
            
            card.addEventListener('mousemove', (e) => {
                this.updateCardGradient(e, card);
            });
        });
    }
}

    // Setup particle system for Web 3.0 background
    setupParticleSystem() {
        const particlesContainer = document.getElementById('particles-container');
        if (!particlesContainer) return;

        // Create particles
        for (let i = 0; i < 30; i++) {
            this.createParticle(particlesContainer);
        }

        // Continuously create new particles
        setInterval(() => {
            if (this.particles.length < 30) {
                this.createParticle(particlesContainer);
            }
        }, 2000);
    }

    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 15 + 10;
        const colors = ['#8B5CF6', '#06B6D4', '#EC4899', '#10B981'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = left + '%';
        particle.style.background = color;
        particle.style.animationDuration = animationDuration + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(particle);
        this.particles.push(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
            this.particles = this.particles.filter(p => p !== particle);
        }, (animationDuration + 5) * 1000);
    }

    // Setup glassmorphism interactive effects
    setupGlassmorphismEffects() {
        const glassElements = document.querySelectorAll('.glass-card, .hero-glass-card');
        
        glassElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const deltaX = (x - centerX) / centerX;
                const deltaY = (y - centerY) / centerY;
                
                element.style.transform = `perspective(1000px) rotateX(${deltaY * 5}deg) rotateY(${deltaX * 5}deg) translateZ(10px)`;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            });
        });
    }

    // Setup brand card interactions
    setupBrandCardInteractions() {
        const brandCards = document.querySelectorAll('.brand-card');
        
        brandCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.createBrandGlow(card);
            });
            
            card.addEventListener('click', (e) => {
                this.createClickEffect(e, card);
            });
        });
    }

    // Parallax scrolling effect
    setupParallaxScrolling() {
        const hero = document.querySelector('.hero');
        const shapes = document.querySelectorAll('.shape');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            
            if (hero) {
                hero.style.transform = `translateY(${rate}px)`;
            }
            
            shapes.forEach((shape, index) => {
                const shapeRate = scrolled * (-0.1 - index * 0.05);
                shape.style.transform = `translateY(${shapeRate}px) rotate(${scrolled * 0.1}deg)`;
            });
        });
    }

    // Advanced effects
    createAdvancedRipple(e, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 2;
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'radial-gradient(circle, rgba(139, 92, 246, 0.6) 0%, transparent 70%)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'advancedRipple 0.8s ease-out';
        ripple.style.pointerEvents = 'none';
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 800);
    }

    createGlowEffect(element) {
        element.style.filter = 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.6))';
        setTimeout(() => {
            element.style.filter = 'none';
        }, 300);
    }

    createHoverParticles(e, element) {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.position = 'absolute';
                particle.style.width = '4px';
                particle.style.height = '4px';
                particle.style.background = '#8B5CF6';
                particle.style.borderRadius = '50%';
                particle.style.left = e.clientX + 'px';
                particle.style.top = e.clientY + 'px';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '9999';
                particle.style.animation = 'floatAway 1s ease-out forwards';
                
                document.body.appendChild(particle);
                
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 1000);
            }, i * 100);
        }
    }

    createBrandGlow(card) {
        const glow = card.querySelector('.brand-glow');
        if (glow) {
            glow.style.opacity = '0.2';
        }
    }

    createClickEffect(e, card) {
        const effect = document.createElement('div');
        effect.style.position = 'absolute';
        effect.style.width = '100px';
        effect.style.height = '100px';
        effect.style.left = (e.offsetX - 50) + 'px';
        effect.style.top = (e.offsetY - 50) + 'px';
        effect.style.background = 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)';
        effect.style.borderRadius = '50%';
        effect.style.animation = 'clickPulse 0.6s ease-out';
        effect.style.pointerEvents = 'none';
        
        card.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 600);
    }

    setupGradientAnimations() {
        const gradientTexts = document.querySelectorAll('.gradient-text');
        
        gradientTexts.forEach(text => {
            text.style.backgroundSize = '200% 200%';
            text.style.animation = 'gradientShift 4s ease-in-out infinite';
        });
    }

    setupFloatingAnimations() {
        const floatingElements = document.querySelectorAll('.floating');
        
        floatingElements.forEach((element, index) => {
            element.style.animationDelay = (index * 0.5) + 's';
        });
    }

    addShimmerEffect(element) {
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        
        const shimmer = document.createElement('div');
        shimmer.style.position = 'absolute';
        shimmer.style.top = '0';
        shimmer.style.left = '-100%';
        shimmer.style.width = '100%';
        shimmer.style.height = '100%';
        shimmer.style.background = 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)';
        shimmer.style.animation = 'shimmer 1.5s ease-out';
        shimmer.style.pointerEvents = 'none';
        
        element.appendChild(shimmer);
        
        setTimeout(() => {
            if (shimmer.parentNode) {
                shimmer.parentNode.removeChild(shimmer);
            }
        }, 1500);
    }

    createBadgeParticles(badge) {
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '3px';
            particle.style.height = '3px';
            particle.style.background = '#8B5CF6';
            particle.style.borderRadius = '50%';
            particle.style.animation = 'badgeParticle 1.5s ease-out forwards';
            particle.style.animationDelay = (i * 0.1) + 's';
            particle.style.pointerEvents = 'none';
            
            const rect = badge.getBoundingClientRect();
            particle.style.left = (rect.left + rect.width / 2) + 'px';
            particle.style.top = (rect.top + rect.height / 2) + 'px';
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 1500);
        }
    }

    updateCardGradient(e, card) {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        card.style.background = `
            radial-gradient(circle at ${x}% ${y}%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            rgba(255, 255, 255, 0.05)
        `;
    }
}

// Global scroll to section function for the CTA button
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const sectionTop = section.offsetTop - navbarHeight;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}



// Enhanced loading animation for Web 3.0
function setupLoadingAnimation() {
    const elementsToAnimate = document.querySelectorAll(
        '.hero-title, .hero-subtitle, .cta-button, .tech-icon, .scroll-indicator'
    );
    
    elementsToAnimate.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px) scale(0.9)';
        element.style.filter = 'blur(10px)';
        
        setTimeout(() => {
            element.style.transition = 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0) scale(1)';
            element.style.filter = 'blur(0)';
        }, index * 300 + 500);
    });
}

// Initialize the Web 3.0 app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ITOptimizationApp();
    setupLoadingAnimation();
});

// Add Web 3.0 CSS animations dynamically
const additionalStyles = `
@keyframes advancedRipple {
    0% {
        transform: scale(0);
        opacity: 0.8;
    }
    50% {
        opacity: 0.4;
    }
    100% {
        transform: scale(1);
        opacity: 0;
    }
}

@keyframes gradientShift {
    0% {
        background-position: 0% 50%;
    }
    50% {
        background-position: 100% 50%;
    }
    100% {
        background-position: 0% 50%;
    }
}

@keyframes shimmer {
    0% {
        left: -100%;
    }
    100% {
        left: 100%;
    }
}

@keyframes floatAway {
    0% {
        transform: translateY(0) scale(1);
        opacity: 1;
    }
    100% {
        transform: translateY(-50px) scale(0);
        opacity: 0;
    }
}

@keyframes clickPulse {
    0% {
        transform: scale(0);
        opacity: 0.8;
    }
    100% {
        transform: scale(1);
        opacity: 0;
    }
}

@keyframes badgeParticle {
    0% {
        transform: translate(0, 0) scale(1);
        opacity: 1;
    }
    100% {
        transform: translate(var(--random-x, 30px), var(--random-y, -30px)) scale(0);
        opacity: 0;
    }
}

.animate-in {
    animation: slideInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes slideInUp {
    0% {
        opacity: 0;
        transform: translateY(50px) scale(0.95);
    }
    100% {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.cta-button {
    position: relative;
    overflow: hidden;
}

.nav-toggle.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
}

.nav-toggle.active span:nth-child(2) {
    opacity: 0;
}

.nav-toggle.active span:nth-child(3) {
    transform: rotate(-45deg) translate(7px, -6px);
}

.glass-card {
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Enhanced mobile responsiveness */
@media (max-width: 768px) {
    .hero-glass-card {
        padding: var(--space-24);
        margin: 0 var(--space-16);
    }
    
    .floating-shapes {
        width: 250px;
        height: 250px;
    }
    
    .shape {
        opacity: 0.5;
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const app = new ITOptimizationApp();
        app.closeMobileMenu();
    }
});

// Add accessibility features
function setupAccessibility() {
    const focusableElements = document.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', () => {
            element.style.outline = '2px solid #3b82f6';
            element.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', () => {
            element.style.outline = '';
            element.style.outlineOffset = '';
        });
    });
}

// Initialize accessibility features for Web 3.0
document.addEventListener('DOMContentLoaded', () => {
    setupAccessibility();
    
    // Add reduced motion support
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.1s');
        document.querySelectorAll('*').forEach(el => {
            el.style.animationDuration = '0.1s';
            el.style.transitionDuration = '0.1s';
        });
    }
});

// Performance optimization
let ticking = false;

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateAnimations);
        ticking = true;
    }
}

function updateAnimations() {
    // Update any animations that need to run on scroll
    ticking = false;
}

window.addEventListener('scroll', requestTick);

// Error handling
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
});

// Export Web 3.0 app instance for debugging
window.ITOptimizationApp = ITOptimizationApp;

// Add performance monitoring
window.addEventListener('load', () => {
    const perfData = performance.getEntriesByType('navigation')[0];
    console.log('🚀 Web 3.0 App Performance:', {
        loadTime: perfData.loadEventEnd - perfData.loadEventStart,
        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
        particles: document.querySelectorAll('.particle').length
    });
});