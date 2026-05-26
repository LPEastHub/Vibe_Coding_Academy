// Wait for the DOM to fully load before running scripts
document.addEventListener('DOMContentLoaded', () => {
    
    // Select all navigation links inside the navbar
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    // Select the Bootstrap collapse element
    const menuToggle = document.getElementById('navbarNav');
    
    // Initialize the Bootstrap Collapse instance (only if the element exists)
    if (menuToggle) {
        // Auto-close mobile menu when a navigation link is clicked
        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                // Check if the menu is currently open (has the 'show' class)
                if (menuToggle.classList.contains('show')) {
                    // Use Bootstrap's API to close it
                    const bsCollapse = new bootstrap.Collapse(menuToggle, {
                        toggle: false
                    });
                    bsCollapse.hide();
                }
            });
        });
    }

    // --- NEW: Scroll-based Animations (Intersection Observer) ---
    // Select all elements marked for scroll animations
    const animatedElements = document.querySelectorAll('.anime-on-scroll');

    // Configure the observer options (how much of the element should be visible)
    const observerOptions = {
        root: null, // use viewport
        threshold: 0.1, // 10% visibility to trigger
        rootMargin: "0px" // no offset
    };

    // Define the callback function when intersection happens
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the active class to trigger the animation
                entry.target.classList.add('anime-active');
                
                // Once animated, stop observing this element
                observer.unobserve(entry.target);
            }
        });
    };

    // Initialize the Intersection Observer
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(observerCallback, observerOptions);
        
        // Start observing each animated element
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for older browsers: show elements immediately
        animatedElements.forEach(element => {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        });
    }
});