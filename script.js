document.addEventListener('DOMContentLoaded', () => {
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                // Optional: Stop observing once appeared
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to observe
    const elementsToAnimate = document.querySelectorAll('.fade-in-up, .fade-in-left');
    
    // Initially add appear to elements in viewport
    setTimeout(() => {
        elementsToAnimate.forEach(el => {
            observer.observe(el);
            // manually trigger for hero elements
            if(el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('appear');
            }
        });
    }, 100);

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 12, 0.9)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 12, 0.7)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Mobile Menu Toggle (Simplified)
    const menuBtn = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    menuBtn.addEventListener('click', () => {
        if(navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
            navActions.style.display = 'none';
        } else {
            // Very simple mobile menu logic for demonstration
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(10, 10, 12, 0.95)';
            navLinks.style.padding = '2rem';
            navLinks.style.borderBottom = '1px solid var(--glass-border)';
            
            navActions.style.display = 'block';
            navActions.style.position = 'absolute';
            navActions.style.top = '250px';
            navActions.style.left = '2rem';
        }
    });

    // Add to cart buttons interaction
    const addBtns = document.querySelectorAll('.btn-outline');
    addBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = btn.innerText;
            btn.innerText = 'Added to Cart ✓';
            btn.style.background = 'var(--primary)';
            btn.style.color = '#000';
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = 'transparent';
                btn.style.color = 'var(--primary)';
            }, 3000);
        });
    });

    // Form submission mock
    const form = document.querySelector('.subscribe-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.btn-primary');
            btn.innerText = 'Subscribed!';
            btn.style.background = '#4CAF50';
            btn.style.color = 'white';
        });
    }

    // Like buttons interactions
    const likeBtns = document.querySelectorAll('.btn-icon');
    likeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if(btn.style.color === 'red') {
                btn.style.color = 'white';
                btn.style.transform = 'scale(1)';
            } else {
                btn.style.color = 'red';
                btn.style.transform = 'scale(1.2)';
            }
        });
    });
});
