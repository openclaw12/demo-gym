// Gym/Fitness JavaScript - Bold Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Enhanced Navbar on Scroll
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(30, 39, 46, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(30, 39, 46, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.class-card, .trainer-card, .testimonial, .pricing-card, .feature, .info-item').forEach(el => {
        observer.observe(el);
    });
    
    // Add animation styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .class-card, .trainer-card, .testimonial, .pricing-card, .feature, .info-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .class-card.animate, .trainer-card.animate, .testimonial.animate, 
        .pricing-card.animate, .feature.animate, .info-item.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        .class-card:nth-child(even).animate,
        .trainer-card:nth-child(2).animate {
            transition-delay: 0.2s;
        }
        
        .class-card:nth-child(3n).animate,
        .trainer-card:nth-child(3).animate {
            transition-delay: 0.4s;
        }
        
        .pricing-card:nth-child(2).animate {
            transition-delay: 0.2s;
        }
        
        .pricing-card:nth-child(3).animate {
            transition-delay: 0.4s;
        }
    `;
    document.head.appendChild(style);
    
    // Contact Form Handling
    const contactForm = document.getElementById('trialForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        
        // Validate required fields
        const requiredFields = ['name', 'email', 'phone', 'membership'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            const input = document.getElementById(field);
            if (!data[field] || data[field].trim() === '') {
                input.style.borderColor = '#ff4757';
                input.style.boxShadow = '0 0 0 3px rgba(255, 71, 87, 0.2)';
                isValid = false;
                
                // Remove error styling after user starts typing
                input.addEventListener('input', function() {
                    this.style.borderColor = '';
                    this.style.boxShadow = '';
                }, { once: true });
            }
        });
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (data.email && !emailRegex.test(data.email)) {
            document.getElementById('email').style.borderColor = '#ff4757';
            document.getElementById('email').style.boxShadow = '0 0 0 3px rgba(255, 71, 87, 0.2)';
            isValid = false;
        }
        
        // Phone validation
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (data.phone && !phoneRegex.test(data.phone)) {
            document.getElementById('phone').style.borderColor = '#ff4757';
            document.getElementById('phone').style.boxShadow = '0 0 0 3px rgba(255, 71, 87, 0.2)';
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            showNotification('🔥 FREE TRIAL CLAIMED! Our team will contact you within 24 hours to schedule your visit!', 'success');
            
            // Reset form
            this.reset();
            
            // In a real application, you would send the data to a server
            console.log('Trial Form Data:', data);
        } else {
            showNotification('⚠️ Please fill in all required fields correctly.', 'error');
        }
    });
    
    // Enhanced Notification System
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) {
            existing.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add enhanced notification styles
        const notificationStyle = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                max-width: 450px;
                padding: 1.5rem 2rem;
                border-radius: 15px;
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                z-index: 10000;
                transform: translateX(100%);
                transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                backdrop-filter: blur(10px);
                border-left: 5px solid;
            }
            
            .notification-success {
                background: linear-gradient(135deg, rgba(46, 213, 115, 0.95), rgba(0, 184, 148, 0.95));
                color: white;
                border-left-color: #2ed573;
            }
            
            .notification-error {
                background: linear-gradient(135deg, rgba(255, 71, 87, 0.95), rgba(214, 48, 49, 0.95));
                color: white;
                border-left-color: #ff4757;
            }
            
            .notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 1.5rem;
                font-weight: 600;
                font-family: var(--font-body);
            }
            
            .notification-message {
                font-size: 1rem;
                line-height: 1.4;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: inherit;
                font-size: 2rem;
                cursor: pointer;
                opacity: 0.7;
                transition: opacity 0.2s ease, transform 0.2s ease;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
            }
            
            .notification-close:hover {
                opacity: 1;
                transform: scale(1.1);
                background: rgba(255, 255, 255, 0.2);
            }
            
            .notification.show {
                transform: translateX(0);
            }
            
            @media (max-width: 480px) {
                .notification {
                    right: 15px;
                    left: 15px;
                    max-width: none;
                    padding: 1rem 1.5rem;
                }
                
                .notification-message {
                    font-size: 0.9rem;
                }
            }
        `;
        
        if (!document.querySelector('#notification-styles')) {
            const styleEl = document.createElement('style');
            styleEl.id = 'notification-styles';
            styleEl.textContent = notificationStyle;
            document.head.appendChild(styleEl);
        }
        
        document.body.appendChild(notification);
        
        // Trigger animation
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', function() {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 400);
        });
        
        // Auto remove after 6 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.classList.remove('show');
                setTimeout(() => {
                    notification.remove();
                }, 400);
            }
        }, 6000);
    }
    
    // Parallax Effect for Hero Section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero');
        if (parallax && window.innerWidth > 768) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });
    
    // Dynamic Counter Animation for Hero Stats
    function animateCounters() {
        const counters = document.querySelectorAll('.stat h3');
        const speed = 200;
        
        counters.forEach(counter => {
            const target = +counter.innerText.replace('+', '');
            const count = +counter.getAttribute('data-count') || 0;
            const increment = target / speed;
            
            if (count < target) {
                counter.setAttribute('data-count', Math.ceil(count + increment));
                counter.innerText = Math.ceil(count + increment) + '+';
                setTimeout(() => animateCounters(), 1);
            } else {
                counter.innerText = target + '+';
            }
        });
    }
    
    // Start counter animation when hero is in view
    const heroObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.unobserve(entry.target);
            }
        });
    });
    
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        heroObserver.observe(heroStats);
    }
    
    // Enhanced Button Hover Effects
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add ripple effect on click
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            if (!document.querySelector('#ripple-styles')) {
                const rippleStyle = document.createElement('style');
                rippleStyle.id = 'ripple-styles';
                rippleStyle.textContent = `
                    @keyframes ripple {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(rippleStyle);
            }
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Class Schedule Interactive Features
    document.querySelectorAll('.class-card').forEach(card => {
        card.addEventListener('click', function() {
            // Add a pulse effect
            this.style.animation = 'pulse 0.6s ease';
            
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
            
            // Show class details (would expand in real implementation)
            const className = this.querySelector('h3').textContent;
            showNotification(`💪 Interested in ${className}? Contact us to book your spot!`, 'info');
        });
    });
    
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(pulseStyle);
    
    // Pricing Card Special Effects
    document.querySelectorAll('.pricing-card:not(.popular)').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.border = '2px solid var(--primary-color)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.border = 'none';
        });
    });
    
    // Trainer Card Interactive Features
    document.querySelectorAll('.trainer-card').forEach(card => {
        const image = card.querySelector('.trainer-image');
        const info = card.querySelector('.trainer-info');
        
        card.addEventListener('mouseenter', function() {
            image.style.transform = 'scale(1.02)';
            info.style.background = 'linear-gradient(135deg, var(--bg-primary), var(--bg-secondary))';
        });
        
        card.addEventListener('mouseleave', function() {
            image.style.transform = 'scale(1)';
            info.style.background = 'var(--bg-primary)';
        });
    });
    
    // Loading Animations for Images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.addEventListener('load', function() {
            this.style.transition = 'opacity 0.5s ease';
            this.style.opacity = '1';
        });
        
        // If image is already loaded (cached)
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
    
    // Testimonials Auto-Rotate (Optional Enhancement)
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonial');
    
    function rotateTestimonials() {
        if (testimonials.length > 2 && window.innerWidth > 768) {
            testimonials.forEach((testimonial, index) => {
                if (index === currentTestimonial) {
                    testimonial.style.transform = 'translateY(-5px) scale(1.02)';
                    testimonial.style.boxShadow = '0 25px 50px var(--shadow-strong)';
                    testimonial.style.border = '2px solid var(--primary-color)';
                } else {
                    testimonial.style.transform = 'translateY(0) scale(1)';
                    testimonial.style.boxShadow = '0 10px 30px var(--shadow-light)';
                    testimonial.style.border = '2px solid transparent';
                }
            });
            
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        }
    }
    
    // Rotate testimonials every 4 seconds
    setInterval(rotateTestimonials, 4000);
    rotateTestimonials();
    
    console.log('💪 FitZone Pro website loaded successfully!');
    console.log('📱 Mobile responsive design active');
    console.log('🎨 Bold & energetic theme enabled');
    console.log('⚡ All interactive features initialized');
    console.log('🏋️ Ready to transform lives!');
});