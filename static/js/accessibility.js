/**
 * Accessibility and Performance Optimizations
 * Screen reader support, keyboard navigation, and performance enhancements
 */

// Accessibility state
let accessibilityState = {
    reducedMotion: false,
    screenReaderMode: false,
    keyboardNavigation: false,
    highContrast: false
};

/**
 * Initialize accessibility features
 */
function initializeAccessibility() {
    detectUserPreferences();
    setupKeyboardNavigation();
    setupScreenReaderSupport();
    setupReducedMotionMode();
    setupFocusManagement();
    addARIALabels();
    setupSkipLinks();
}

/**
 * Detect user accessibility preferences
 */
function detectUserPreferences() {
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        accessibilityState.reducedMotion = true;
        enableReducedMotionMode();
    }
    
    // Check for high contrast preference
    if (window.matchMedia('(prefers-contrast: high)').matches) {
        accessibilityState.highContrast = true;
        enableHighContrastMode();
    }
    
    // Check for screen reader
    if (navigator.userAgent.includes('NVDA') || 
        navigator.userAgent.includes('JAWS') || 
        navigator.userAgent.includes('VoiceOver')) {
        accessibilityState.screenReaderMode = true;
        enableScreenReaderMode();
    }
}

/**
 * Setup comprehensive keyboard navigation
 */
function setupKeyboardNavigation() {
    let focusableElements = [];
    let currentFocusIndex = 0;
    
    function updateFocusableElements() {
        focusableElements = Array.from(document.querySelectorAll(
            'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"]), .project-card, .cosmic-btn'
        )).filter(el => {
            return el.offsetWidth > 0 && el.offsetHeight > 0 && !el.disabled;
        });
    }
    
    updateFocusableElements();
    
    document.addEventListener('keydown', (e) => {
        accessibilityState.keyboardNavigation = true;
        
        switch (e.key) {
            case 'Tab':
                // Enhanced tab navigation with visual feedback
                setTimeout(() => {
                    const activeElement = document.activeElement;
                    if (activeElement) {
                        addFocusRing(activeElement);
                    }
                }, 0);
                break;
                
            case 'Enter':
            case ' ':
                // Activate focused element
                const focusedElement = document.activeElement;
                if (focusedElement && (focusedElement.classList.contains('cosmic-btn') || 
                    focusedElement.classList.contains('project-card'))) {
                    e.preventDefault();
                    focusedElement.click();
                }
                break;
                
            case 'Escape':
                // Close modals, menus, etc.
                closeAllModals();
                break;
                
            case 'ArrowDown':
            case 'ArrowUp':
                // Navigate between sections
                if (e.target === document.body) {
                    e.preventDefault();
                    navigateSections(e.key === 'ArrowDown' ? 1 : -1);
                }
                break;
                
            case 'Home':
                // Go to top
                if (e.ctrlKey) {
                    e.preventDefault();
                    scrollToSection('hero');
                }
                break;
                
            case 'End':
                // Go to bottom
                if (e.ctrlKey) {
                    e.preventDefault();
                    scrollToSection('contact');
                }
                break;
        }
    });
    
    // Update focusable elements when DOM changes
    const observer = new MutationObserver(updateFocusableElements);
    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['disabled', 'tabindex']
    });
}

/**
 * Add visual focus ring for keyboard navigation
 */
function addFocusRing(element) {
    // Remove existing focus rings
    document.querySelectorAll('.cosmic-focus-ring').forEach(ring => ring.remove());
    
    const ring = document.createElement('div');
    ring.className = 'cosmic-focus-ring absolute border-2 border-nebula-cyan rounded-lg pointer-events-none z-50';
    ring.style.transition = 'all 0.2s ease';
    
    const rect = element.getBoundingClientRect();
    ring.style.left = (rect.left - 2) + 'px';
    ring.style.top = (rect.top - 2) + 'px';
    ring.style.width = (rect.width + 4) + 'px';
    ring.style.height = (rect.height + 4) + 'px';
    ring.style.boxShadow = '0 0 0 2px rgba(0, 255, 255, 0.5)';
    
    document.body.appendChild(ring);
    
    // Remove after blur
    element.addEventListener('blur', () => {
        setTimeout(() => ring.remove(), 100);
    }, { once: true });
}

/**
 * Navigate between sections with keyboard
 */
function navigateSections(direction) {
    const sections = ['hero', 'skills', 'projects', 'performance', 'about', 'contact'];
    const currentSection = getCurrentSection();
    const currentIndex = sections.indexOf(currentSection);
    
    let nextIndex = currentIndex + direction;
    if (nextIndex < 0) nextIndex = 0;
    if (nextIndex >= sections.length) nextIndex = sections.length - 1;
    
    scrollToSection(sections[nextIndex]);
    announceToScreenReader(`Navigated to ${sections[nextIndex]} section`);
}

/**
 * Get current section based on scroll position
 */
function getCurrentSection() {
    const sections = ['hero', 'skills', 'projects', 'performance', 'about', 'contact'];
    const scrollPosition = window.pageYOffset + 100;
    
    for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
            return sections[i];
        }
    }
    return 'hero';
}

/**
 * Setup screen reader support
 */
function setupScreenReaderSupport() {
    // Create live region for announcements
    const liveRegion = document.createElement('div');
    liveRegion.id = 'cosmic-live-region';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    document.body.appendChild(liveRegion);
    
    // Announce page load completion
    setTimeout(() => {
        announceToScreenReader('Cosmic portfolio loaded. Use arrow keys to navigate sections, tab to navigate interactive elements.');
    }, 3000);
    
    // Announce scroll progress
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (accessibilityState.screenReaderMode) {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                const currentSection = getCurrentSection();
                announceToScreenReader(`Now viewing ${currentSection} section`);
            }, 1000);
        }
    });
}

/**
 * Announce messages to screen readers
 */
function announceToScreenReader(message) {
    const liveRegion = document.getElementById('cosmic-live-region');
    if (liveRegion) {
        liveRegion.textContent = message;
        
        // Clear after announcement
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1000);
    }
}

/**
 * Setup reduced motion mode
 */
function setupReducedMotionMode() {
    if (accessibilityState.reducedMotion) {
        enableReducedMotionMode();
    }
    
    // Add toggle button
    const toggleButton = document.createElement('button');
    toggleButton.className = 'fixed bottom-4 left-4 glass-dark px-4 py-2 rounded-lg font-cosmic text-sm z-40';
    toggleButton.textContent = accessibilityState.reducedMotion ? 'Enable Animations' : 'Reduce Motion';
    toggleButton.setAttribute('aria-label', 'Toggle animation preferences');
    
    toggleButton.addEventListener('click', () => {
        accessibilityState.reducedMotion = !accessibilityState.reducedMotion;
        if (accessibilityState.reducedMotion) {
            enableReducedMotionMode();
            toggleButton.textContent = 'Enable Animations';
        } else {
            disableReducedMotionMode();
            toggleButton.textContent = 'Reduce Motion';
        }
        announceToScreenReader(`Animations ${accessibilityState.reducedMotion ? 'disabled' : 'enabled'}`);
    });
    
    document.body.appendChild(toggleButton);
}

/**
 * Enable reduced motion mode
 */
function enableReducedMotionMode() {
    const style = document.createElement('style');
    style.id = 'reduced-motion-styles';
    style.textContent = `
        *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
        }
        
        .animate-float,
        .animate-pulse-glow,
        .animate-drift,
        .animate-twinkle,
        .animate-orbit {
            animation: none !important;
        }
        
        .parallax-element {
            transform: none !important;
        }
    `;
    
    document.head.appendChild(style);
    
    // Disable Three.js animations
    if (window.stars) {
        window.stars.rotation.x = 0;
        window.stars.rotation.y = 0;
    }
}

/**
 * Disable reduced motion mode
 */
function disableReducedMotionMode() {
    const style = document.getElementById('reduced-motion-styles');
    if (style) {
        style.remove();
    }
}

/**
 * Enable high contrast mode
 */
function enableHighContrastMode() {
    const style = document.createElement('style');
    style.id = 'high-contrast-styles';
    style.textContent = `
        :root {
            --text-primary: #ffffff !important;
            --text-secondary: #ffffff !important;
            --bg-primary: #000000 !important;
            --bg-secondary: #1a1a1a !important;
            --accent-color: #ffff00 !important;
        }
        
        .glass, .glass-dark {
            background: rgba(255, 255, 255, 0.1) !important;
            border: 2px solid #ffffff !important;
        }
        
        .text-gray-300,
        .text-gray-400 {
            color: #ffffff !important;
        }
        
        .neon-text {
            color: #ffff00 !important;
            text-shadow: 0 0 10px #ffff00 !important;
        }
    `;
    
    document.head.appendChild(style);
}

/**
 * Setup focus management
 */
function setupFocusManagement() {
    // Focus trap for modals
    let lastFocusedElement = null;
    
    document.addEventListener('focusin', (e) => {
        if (!e.target.closest('.modal') && document.querySelector('.modal')) {
            // Redirect focus back to modal
            const modal = document.querySelector('.modal');
            const firstFocusable = modal.querySelector('button, input, textarea, a[href]');
            if (firstFocusable) {
                firstFocusable.focus();
            }
        }
    });
    
    // Save focus before modal opens
    window.addEventListener('beforeModal', (e) => {
        lastFocusedElement = document.activeElement;
    });
    
    // Restore focus after modal closes
    window.addEventListener('afterModal', (e) => {
        if (lastFocusedElement) {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    });
}

/**
 * Add comprehensive ARIA labels
 */
function addARIALabels() {
    // Navigation
    const nav = document.querySelector('nav');
    if (nav) {
        nav.setAttribute('role', 'navigation');
        nav.setAttribute('aria-label', 'Main navigation');
    }
    
    // Sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        const heading = section.querySelector('h1, h2, h3');
        if (heading) {
            const id = `section-${index}`;
            heading.id = id;
            section.setAttribute('aria-labelledby', id);
        }
    });
    
    // Interactive elements
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `View project ${index + 1} details`);
    });
    
    // Skills canvas
    const skillsCanvas = document.getElementById('skills-canvas');
    if (skillsCanvas) {
        skillsCanvas.setAttribute('role', 'img');
        skillsCanvas.setAttribute('aria-label', 'Interactive skills constellation showing technical expertise');
    }
    
    // Galaxy iframe
    const galaxyIframe = document.querySelector('iframe');
    if (galaxyIframe) {
        galaxyIframe.setAttribute('aria-label', 'Decorative 3D galaxy animation');
        galaxyIframe.setAttribute('title', 'Rotating neutron star visualization');
    }
}

/**
 * Setup skip links for accessibility
 */
function setupSkipLinks() {
    const skipLinks = document.createElement('div');
    skipLinks.className = 'skip-links sr-only focus:not-sr-only fixed top-0 left-0 z-50 bg-cosmic-dark p-4';
    skipLinks.innerHTML = `
        <a href="#hero" class="skip-link">Skip to main content</a>
        <a href="#cosmic-nav" class="skip-link">Skip to navigation</a>
        <a href="#skills" class="skip-link">Skip to skills</a>
        <a href="#projects" class="skip-link">Skip to projects</a>
        <a href="#contact" class="skip-link">Skip to contact</a>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }
        
        .sr-only:focus,
        .focus\\:not-sr-only:focus {
            position: static;
            width: auto;
            height: auto;
            padding: 0.5rem;
            margin: 0;
            overflow: visible;
            clip: auto;
            white-space: normal;
        }
        
        .skip-link {
            display: inline-block;
            padding: 0.5rem 1rem;
            margin-right: 1rem;
            background: #1a0f2e;
            color: #00ffff;
            text-decoration: none;
            border: 1px solid #8a2be2;
            border-radius: 0.25rem;
        }
        
        .skip-link:focus {
            outline: 2px solid #00ffff;
            outline-offset: 2px;
        }
    `;
    
    document.head.appendChild(style);
    document.body.insertBefore(skipLinks, document.body.firstChild);
}

/**
 * Close all modals and overlays
 */
function closeAllModals() {
    document.querySelectorAll('.modal, .overlay, .popup').forEach(modal => {
        modal.remove();
    });
    
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
    }
}

/**
 * Performance optimizations
 */
function initializePerformanceOptimizations() {
    // Lazy load images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Debounce scroll events
    let scrollTimeout;
    const originalScrollHandler = window.onscroll;
    
    window.onscroll = function(e) {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            if (originalScrollHandler) {
                originalScrollHandler.call(this, e);
            }
        }, 16); // ~60fps
    };
    
    // Optimize Three.js rendering
    if (window.renderer) {
        window.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }
    
    // Preload critical resources
    preloadCriticalResources();
}

/**
 * Preload critical resources
 */
function preloadCriticalResources() {
    const criticalResources = [
        'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Exo+2:wght@300;400;500;600;700&display=swap',
        'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js'
    ];
    
    criticalResources.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = url.includes('.css') ? 'style' : 'script';
        link.href = url;
        document.head.appendChild(link);
    });
}

/**
 * Monitor performance metrics
 */
function initializePerformanceMonitoring() {
    if ('PerformanceObserver' in window) {
        // Monitor largest contentful paint
        const lcpObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            console.log('LCP:', lastEntry.startTime);
        });
        
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        
        // Monitor cumulative layout shift
        const clsObserver = new PerformanceObserver((list) => {
            let clsValue = 0;
            for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                }
            }
            console.log('CLS:', clsValue);
        });
        
        clsObserver.observe({ entryTypes: ['layout-shift'] });
    }
}

// Initialize accessibility and performance features
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        initializeAccessibility();
        initializePerformanceOptimizations();
        initializePerformanceMonitoring();
    }, 1000);
});

// Export for global access
window.accessibilityState = accessibilityState;
window.announceToScreenReader = announceToScreenReader;