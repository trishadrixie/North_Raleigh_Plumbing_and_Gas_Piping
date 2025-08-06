// North Raleigh Plumbing Website JavaScript
// Handles mobile menu, form submissions, smooth scrolling, and lead capture

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initSmoothScrolling();
    initFormHandling();
    initModalFunctionality();
    initClickToCall();
    initScrollAnimations();
    initAnalytics();
});

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
            
            // Update button icon
            mobileMenuBtn.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
        });
        
        // Close menu when clicking nav links
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                mobileMenuBtn.textContent = '☰';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                mobileMenuBtn.textContent = '☰';
            }
        });
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Form Handling and Lead Capture
function initFormHandling() {
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Estimate Form
    const estimateForm = document.getElementById('estimateForm');
    if (estimateForm) {
        estimateForm.addEventListener('submit', handleEstimateForm);
    }
}

function handleContactForm(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Validate required fields
    if (!data.name || !data.phone || !data.service) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }
    
    // Validate phone number
    if (!isValidPhone(data.phone)) {
        showNotification('Please enter a valid phone number.', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual endpoint)
    setTimeout(() => {
        // Track form submission
        trackEvent('contact_form_submit', {
            service: data.service,
            source: 'contact_form'
        });
        
        // Show success message
        showNotification('Thank you! We\'ll call you back within 30 minutes during business hours.', 'success');
        
        // Reset form
        e.target.reset();
        
        // Restore button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // In a real implementation, you would send this data to your server
        console.log('Contact form submission:', data);
        
    }, 1500);
}

function handleEstimateForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    const requiredFields = e.target.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#EF4444';
        } else {
            field.style.borderColor = '';
        }
    });
    
    if (!isValid) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Track estimate request
        trackEvent('estimate_request', {
            source: 'estimate_modal'
        });
        
        // Show success message
        showNotification('Estimate request submitted! We\'ll contact you within 2 hours with your free estimate.', 'success');
        
        // Close modal and reset form
        closeEstimateForm();
        e.target.reset();
        
        // Restore button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        console.log('Estimate form submission:', data);
        
    }, 1500);
}

// Modal Functionality
function initModalFunctionality() {
    const modal = document.getElementById('estimateModal');
    
    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeEstimateForm();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeEstimateForm();
        }
    });
}

function openEstimateForm() {
    const modal = document.getElementById('estimateModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Track modal open
        trackEvent('estimate_modal_open', {
            source: 'cta_button'
        });
    }
}

function closeEstimateForm() {
    const modal = document.getElementById('estimateModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Click-to-Call Tracking
function initClickToCall() {
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Track phone clicks
            trackEvent('phone_click', {
                phone_number: this.getAttribute('href'),
                source: getClickSource(this)
            });
        });
    });
}

function getClickSource(element) {
    // Determine the source of the phone click
    if (element.closest('.hero')) return 'hero';
    if (element.closest('.nav')) return 'header';
    if (element.closest('.service-card')) return 'service_card';
    if (element.closest('.cta-section')) return 'cta_section';
    if (element.closest('.footer')) return 'footer';
    return 'unknown';
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .about-image, .water-heater-types > *');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Analytics and Event Tracking
function initAnalytics() {
    // Track page load
    trackEvent('page_view', {
        page: 'home',
        timestamp: new Date().toISOString()
    });
    
    // Track scroll depth
    let maxScroll = 0;
    const scrollDepthMarkers = [25, 50, 75, 100];
    
    window.addEventListener('scroll', function() {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            
            scrollDepthMarkers.forEach(marker => {
                if (scrollPercent >= marker && !window[`scrollTracked${marker}`]) {
                    trackEvent('scroll_depth', {
                        depth: marker,
                        timestamp: new Date().toISOString()
                    });
                    window[`scrollTracked${marker}`] = true;
                }
            });
        }
    });
    
    // Track time on page
    const startTime = Date.now();
    window.addEventListener('beforeunload', function() {
        const timeOnPage = Math.round((Date.now() - startTime) / 1000);
        trackEvent('time_on_page', {
            seconds: timeOnPage
        });
    });
}

function trackEvent(eventName, properties = {}) {
    // In a real implementation, you would send this to Google Analytics, Facebook Pixel, etc.
    console.log('Event tracked:', eventName, properties);
    
    // Example Google Analytics 4 tracking (if gtag is loaded)
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
    
    // Example Facebook Pixel tracking (if fbq is loaded)
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, properties);
    }
}

// Utility Functions
function isValidPhone(phone) {
    // Basic phone validation - accepts various formats
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '');
    return phoneRegex.test(cleanPhone) && cleanPhone.length >= 10;
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles if not already present
    if (!document.getElementById('notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                max-width: 400px;
                padding: 16px;
                border-radius: 8px;
                color: white;
                z-index: 3000;
                animation: slideInRight 0.3s ease-out;
            }
            .notification-success { background: #059669; }
            .notification-error { background: #EF4444; }
            .notification-info { background: #3B82F6; }
            .notification-content {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 20px;
                cursor: pointer;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Emergency Contact Functionality
function callEmergency() {
    trackEvent('emergency_call', {
        source: 'emergency_button',
        timestamp: new Date().toISOString()
    });
    
    // Direct to phone call
    window.location.href = 'tel:9192916620';
}

// Lead Magnet Tracking
function trackLeadMagnet(type) {
    trackEvent('lead_magnet_interest', {
        type: type,
        timestamp: new Date().toISOString()
    });
}

// Service-specific CTAs
function requestServiceQuote(serviceType) {
    trackEvent('service_quote_request', {
        service: serviceType,
        source: 'service_card'
    });
    
    // In a real implementation, you might:
    // 1. Open a pre-filled form modal
    // 2. Direct to a service-specific landing page
    // 3. Start a chat conversation
    
    openEstimateForm();
}

// Mobile-specific enhancements
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

if (isMobileDevice()) {
    // Add mobile-specific classes or behaviors
    document.body.classList.add('mobile-device');
    
    // Enhance touch interactions
    document.addEventListener('touchstart', function() {}, { passive: true });
}

// Performance optimization
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if needed
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Global functions (accessible from HTML)
window.openEstimateForm = openEstimateForm;
window.closeEstimateForm = closeEstimateForm;
window.callEmergency = callEmergency;
window.trackLeadMagnet = trackLeadMagnet;
window.requestServiceQuote = requestServiceQuote;