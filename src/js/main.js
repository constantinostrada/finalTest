/**
 * finalTest - Main JavaScript file
 * Production-ready boilerplate with modern ES6+ features
 */

class App {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupNavigation();
        this.setupScrollAnimations();
        this.setupMobileMenu();
        console.log('finalTest app initialized successfully!');
    }

    setupEventListeners() {
        // DOM Content Loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.onDOMReady());
        } else {
            this.onDOMReady();
        }

        // Window events
        window.addEventListener('resize', this.debounce(this.onWindowResize.bind(this), 250));
        window.addEventListener('scroll', this.throttle(this.onWindowScroll.bind(this), 16));
    }

    onDOMReady() {
        // Animate elements on page load
        this.animateOnLoad();
        
        // Setup CTA button
        const ctaButton = document.querySelector('.hero__cta');
        if (ctaButton) {
            ctaButton.addEventListener('click', this.onCTAClick.bind(this));
        }
    }

    onWindowResize() {
        // Handle window resize events
        this.updateViewportHeight();
    }

    onWindowScroll() {
        // Handle scroll events
        this.updateScrollProgress();
        this.checkElementsInView();
    }

    setupNavigation() {
        // Smooth scroll for navigation links
        const navLinks = document.querySelectorAll('.nav__link[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', this.onNavLinkClick.bind(this));
        });

        // Update active nav link on scroll
        this.updateActiveNavLink();
    }

    onNavLinkClick(event) {
        event.preventDefault();
        const targetId = event.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    setupMobileMenu() {
        const navToggle = document.querySelector('.nav__toggle');
        const navMenu = document.querySelector('.nav__menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navToggle.classList.toggle('active');
                navMenu.classList.toggle('active');
                document.body.classList.toggle('nav-open');
            });

            // Close mobile menu when clicking on a link
            const navLinks = document.querySelectorAll('.nav__link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.classList.remove('nav-open');
                });
            });
        }
    }

    setupScrollAnimations() {
        // Intersection Observer for scroll animations
        if ('IntersectionObserver' in window) {
            this.observeElements();
        }
    }

    observeElements() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements that should animate on scroll
        const animatedElements = document.querySelectorAll('.feature, .about__text');
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    animateOnLoad() {
        // Add entrance animations to hero elements
        const heroTitle = document.querySelector('.hero__title');
        const heroDescription = document.querySelector('.hero__description');
        const heroCta = document.querySelector('.hero__cta');

        if (heroTitle) {
            setTimeout(() => heroTitle.classList.add('fade-in'), 100);
        }
        if (heroDescription) {
            setTimeout(() => heroDescription.classList.add('fade-in'), 300);
        }
        if (heroCta) {
            setTimeout(() => heroCta.classList.add('fade-in'), 500);
        }
    }

    onCTAClick(event) {
        event.preventDefault();
        
        // Example CTA action - scroll to about section
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = aboutSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }

        // Track CTA click (placeholder for analytics)
        this.trackEvent('CTA Click', 'Hero', 'Get Started');
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav__link[href^="#"]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const navLink = document.querySelector(`.nav__link[href="#${entry.target.id}"]`);
                
                if (entry.isIntersecting && navLink) {
                    // Remove active class from all nav links
                    navLinks.forEach(link => link.classList.remove('active'));
                    // Add active class to current nav link
                    navLink.classList.add('active');
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '-64px 0px -50% 0px'
        });

        sections.forEach(section => observer.observe(section));
    }

    updateViewportHeight() {
        // Update CSS custom property for viewport height (useful for mobile)
        document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
    }

    updateScrollProgress() {
        // Update scroll progress (can be used for progress bar)
        const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        document.documentElement.style.setProperty('--scroll-progress', `${Math.min(scrolled, 100)}%`);
    }

    checkElementsInView() {
        // Additional scroll-based functionality can be added here
        const scrollY = window.pageYOffset;
        const header = document.querySelector('.header');
        
        if (header) {
            if (scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }

    // Utility functions
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    trackEvent(action, category, label) {
        // Placeholder for analytics tracking
        console.log(`Event tracked: ${action} - ${category} - ${label}`);
        
        // Example: Google Analytics
        // if (typeof gtag !== 'undefined') {
        //     gtag('event', action, {
        //         event_category: category,
        //         event_label: label
        //     });
        // }
    }

    // Public API methods
    static getInstance() {
        if (!App.instance) {
            App.instance = new App();
        }
        return App.instance;
    }

    destroy() {
        // Cleanup method for removing event listeners
        window.removeEventListener('resize', this.onWindowResize);
        window.removeEventListener('scroll', this.onWindowScroll);
        console.log('App instance destroyed');
    }
}

// Feature detection and polyfills
const loadPolyfills = () => {
    const promises = [];

    // Check for IntersectionObserver support
    if (!('IntersectionObserver' in window)) {
        promises.push(
            import('intersection-observer').catch(() => 
                console.warn('Could not load IntersectionObserver polyfill')
            )
        );
    }

    // Check for smooth scroll support
    if (!('scrollBehavior' in document.documentElement.style)) {
        promises.push(
            import('smoothscroll-polyfill').then(module => {
                module.polyfill();
            }).catch(() => 
                console.warn('Could not load smooth scroll polyfill')
            )
        );
    }

    return Promise.all(promises);
};

// Initialize the application
const initApp = async () => {
    try {
        await loadPolyfills();
        const app = App.getInstance();
        
        // Make app instance globally available for debugging
        window.app = app;
        
    } catch (error) {
        console.error('Failed to initialize app:', error);
    }
};

// Start the application
initApp();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = App;
}