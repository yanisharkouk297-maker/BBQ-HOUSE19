// ===== MAIN JAVASCRIPT APPLICATION =====

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    const app = new BBQHouseApp();
    app.init();
});

class BBQHouseApp {
    constructor() {
        this.menuRenderer = null;
        this.menuStats = null;
        this.heroSlideshow = null;
        this.lightbox = null;
        this.isMobile = window.innerWidth <= 768;
    }
    
    init() {
        this.initializeComponents();
        this.setupEventListeners();
        this.setupIntersectionObserver();
        this.startHeroSlideshow();
        this.animateOnScroll();
    }
    
    initializeComponents() {
        // Initialize menu system
        this.menuRenderer = new MenuRenderer();
        this.menuStats = new MenuStats();
        
        // Initialize other components
        this.heroSlideshow = new HeroSlideshow();
        this.lightbox = new Lightbox();
        
        // Initialize mobile menu
        this.mobileMenu = new MobileMenu();
    }
    
    setupEventListeners() {
        // Navbar scroll effect
        window.addEventListener('scroll', this.handleScroll.bind(this));
        
        // Smooth scrolling for anchor links
        this.setupSmoothScrolling();
        
        // Gallery lightbox
        this.setupGallery();
        
        // Form handling
        this.setupForms();
        
        // Window resize handling
        window.addEventListener('resize', this.handleResize.bind(this));
        
        // Scroll indicator
        this.setupScrollIndicator();
    }
    
    handleScroll() {
        const navbar = document.getElementById('navbar');
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class to navbar
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update scroll progress bar
        this.updateScrollProgress();
    }
    
    setupSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (this.isMobile) {
                        this.mobileMenu.close();
                    }
                }
            });
        });
    }
    
    setupGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const imgSrc = item.querySelector('.gallery-img').src;
                const caption = item.querySelector('.gallery-img').alt;
                this.lightbox.open(imgSrc, caption);
            });
        });
    }
    
    setupForms() {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', this.handleFormSubmit.bind(this));
        }
    }
    
    handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission (replace with actual backend call)
        setTimeout(() => {
            // Reset form
            form.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            // Show success message
            this.showNotification('Message sent successfully!', 'success');
        }, 2000);
    }
    
    setupScrollIndicator() {
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                document.querySelector('#about').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    }
    
    handleResize() {
        this.isMobile = window.innerWidth <= 768;
    }
    
    startHeroSlideshow() {
        this.heroSlideshow.init();
    }
    
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animateElements = document.querySelectorAll('.feature-card, .menu-item, .gallery-item');
        animateElements.forEach(el => {
            el.classList.add('js-animate');
            observer.observe(el);
        });
    }
    
    animateOnScroll() {
        const elements = document.querySelectorAll('[class*="animate-"]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        });
        
        elements.forEach(el => {
            el.style.animationPlayState = 'paused';
            observer.observe(el);
        });
    }
    
    updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        let progressBar = document.querySelector('.scroll-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'scroll-progress';
            document.body.appendChild(progressBar);
        }
        
        progressBar.style.width = scrollPercent + '%';
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 25px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '600',
            zIndex: '9999',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            backgroundColor: type === 'success' ? '#4CAF50' : '#2196F3'
        });
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after delay
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// ===== HERO SLIDESHOW CLASS =====

class HeroSlideshow {
    constructor() {
        this.slides = document.querySelectorAll('.slide');
        this.currentIndex = 0;
        this.interval = null;
    }
    
    init() {
        this.startSlideshow();
    }
    
    startSlideshow() {
        this.interval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }
    
    nextSlide() {
        // Remove active class from current slide
        this.slides[this.currentIndex].classList.remove('active');
        
        // Move to next slide
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        
        // Add active class to new slide
        this.slides[this.currentIndex].classList.add('active');
    }
    
    stopSlideshow() {
        if (this.interval) {
            clearInterval(this.interval);
        }
    }
}

// ===== LIGHTBOX CLASS =====

class Lightbox {
    constructor() {
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImg = document.getElementById('lightbox-img');
        this.lightboxCaption = document.getElementById('lightbox-caption');
        this.closeButton = document.querySelector('.close-lightbox');
        this.init();
    }
    
    init() {
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        this.closeButton.addEventListener('click', () => {
            this.close();
        });
        
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.close();
            }
        });
        
        // Close with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.lightbox.classList.contains('active')) {
                this.close();
            }
        });
    }
    
    open(imageSrc, caption) {
        this.lightboxImg.src = imageSrc;
        this.lightboxCaption.textContent = caption;
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    close() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== MOBILE MENU CLASS =====

class MobileMenu {
    constructor() {
        this.navMenu = document.getElementById('nav-menu');
        this.navToggle = document.getElementById('nav-toggle');
        this.init();
    }
    
    init() {
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        this.navToggle.addEventListener('click', () => {
            this.toggle();
        });
        
        // Close menu when clicking nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.close();
            });
        });
    }
    
    toggle() {
        this.navMenu.classList.toggle('active');
        this.navToggle.classList.toggle('active');
    }
    
    open() {
        this.navMenu.classList.add('active');
        this.navToggle.classList.add('active');
    }
    
    close() {
        this.navMenu.classList.remove('active');
        this.navToggle.classList.remove('active');
    }
}

// ===== CUSTOM CURSOR (DESKTOP ONLY) =====

class CustomCursor {
    constructor() {
        this.cursor = null;
        this.isDesktop = window.innerWidth > 768;
        this.init();
    }
    
    init() {
        if (!this.isDesktop) return;
        
        this.createCursor();
        this.setupEventListeners();
    }
    
    createCursor() {
        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        Object.assign(this.cursor.style, {
            position: 'fixed',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            background: 'rgba(230, 57, 70, 0.5)',
            pointerEvents: 'none',
            zIndex: '9999',
            transform: 'translate(-50%, -50%)',
            transition: 'all 0.1s ease',
            mixBlendMode: 'difference'
        });
        document.body.appendChild(this.cursor);
    }
    
    setupEventListeners() {
        if (!this.cursor) return;
        
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX + 'px';
            this.cursor.style.top = e.clientY + 'px';
        });
        
        // Enlarge cursor on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .gallery-item');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.transform = 'translate(-50%, -50%) scale(2)';
                this.cursor.style.background = 'rgba(247, 127, 0, 0.8)';
            });
            
            el.addEventListener('mouseleave', () => {
                this.cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                this.cursor.style.background = 'rgba(230, 57, 70, 0.5)';
            });
        });
    }
}

// ===== LAZY LOADING =====

class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[data-src]');
        this.init();
    }
    
    init() {
        if ('IntersectionObserver' in window) {
            this.setupIntersectionObserver();
        } else {
            this.loadAllImages();
        }
    }
    
    setupIntersectionObserver() {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        this.images.forEach(img => imageObserver.observe(img));
    }
    
    loadAllImages() {
        this.images.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
        });
    }
}

// ===== PERFORMANCE MONITOR =====

class PerformanceMonitor {
    constructor() {
        this.init();
    }
    
    init() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            this.logPerformance();
        });
    }
    
    logPerformance() {
        if ('performance' in window) {
            const perfData = performance.timing;
            const loadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page loaded in ${loadTime}ms`);
        }
    }
}

// ===== INITIALIZE OPTIONAL FEATURES =====

// Initialize optional features after main app
setTimeout(() => {
    new CustomCursor();
    new LazyLoader();
    new PerformanceMonitor();
}, 1000);

// ===== SERVICE WORKER REGISTRATION (FOR PWA) =====

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
