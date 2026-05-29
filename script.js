/**
 * JAI AMBE TYRE SERVICE - INTERACTIVE WEB LOGIC
 * Features: Mobile Menu Toggle, Scroll-activated Header, Intersection Observer reveals, 
 * Form submission micro-interactions, Smooth Scroll Anchor spy.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. MOBILE MENU TOGGLE
       ========================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
            
            // Prevent body scroll when menu is active on mobile
            if (navMenu.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close mobile menu when a nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('open');
                navMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    /* ==========================================
       2. STICKY NAVBAR ON SCROLL
       ========================================== */
    const navbar = document.getElementById('navbar');

    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleNavbarScroll);
    // Trigger once on load in case page is refreshed already scrolled
    handleNavbarScroll();

    /* ==========================================
       3. INTERSECTION OBSERVER - SCROLL REVEALS
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add delay if specified
                    const delay = entry.target.getAttribute('data-delay');
                    if (delay) {
                        setTimeout(() => {
                            entry.target.classList.add('active');
                        }, delay * 150); // scales delay (e.g. 1 = 150ms)
                    } else {
                        entry.target.classList.add('active');
                    }
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        };

        const revealObserver = new IntersectionObserver(revealCallback, {
            root: null, // viewport
            threshold: 0.15, // trigger when 15% visible
            rootMargin: '0px 0px -50px 0px' // adjust bottom margin
        });

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => {
            el.classList.add('active');
        });
    }

    /* ==========================================
       4. SCROLLSPY (ACTIVE NAV STATE ON SCROLL)
       ========================================== */
    const sections = document.querySelectorAll('section[id]');
    
    const scrollSpyCallback = () => {
        const scrollPosition = window.scrollY + 120; // offset navbar height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    activeLink.classList.add('active');
                }
            } else if (scrollPosition < 300) {
                // If at the very top, highlight "Home"
                navLinks.forEach(link => link.classList.remove('active'));
                const homeLink = document.querySelector('.nav-link[href="#"]');
                if (homeLink) homeLink.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', scrollSpyCallback);

    /* ==========================================
       5. CONTACT FORM MICRO-INTERACTION & ENQUIRY (WHATSAPP INTEGRATION)
       ========================================== */
    const enquiryForm = document.getElementById('enquiry-form');
    const submitBtn = document.getElementById('submit-btn');
    const formSuccessBox = document.getElementById('form-success-box');

    if (enquiryForm && submitBtn && formSuccessBox) {
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate form inputs (browser validate already runs due to 'required' attributes)
            const nameVal = document.getElementById('form-name').value.trim();
            const phoneVal = document.getElementById('form-phone').value.trim();
            const vehicleVal = document.getElementById('form-vehicle').value.trim() || 'Not specified';
            const messageVal = document.getElementById('form-message').value.trim();

            if (!nameVal || !phoneVal || !messageVal) {
                alert('Please fill in all required fields.');
                return;
            }

            // Simulate form submission animation
            const btnText = submitBtn.querySelector('.btn-text');
            const btnSpinner = submitBtn.querySelector('.btn-spinner');

            if (btnText && btnSpinner) {
                btnText.classList.add('hidden');
                btnSpinner.classList.remove('hidden');
                submitBtn.disabled = true;

                // Format WhatsApp query message
                const whatsappText = `*New Website Enquiry - Jai Ambe Tyre Service*\n` +
                                     `----------------------------------------\n` +
                                     `*Customer Name:* ${nameVal}\n` +
                                     `*Customer Phone:* ${phoneVal}\n` +
                                     `*Vehicle / Tyre Brand:* ${vehicleVal}\n` +
                                     `*Message:* ${messageVal}`;

                const encodedText = encodeURIComponent(whatsappText);
                const whatsappUrl = `https://wa.me/918305405439?text=${encodedText}`;

                // Simulate server dispatch delay, then open WhatsApp and show feedback
                setTimeout(() => {
                    // Hide the form with a fadeout transition
                    enquiryForm.classList.add('hidden');
                    
                    // Show success block
                    formSuccessBox.classList.remove('hidden');
                    
                    // Scroll success block slightly into view for mobile viewports
                    formSuccessBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                    // Launch WhatsApp with pre-filled enquiry data in a new window
                    window.open(whatsappUrl, '_blank');
                }, 1500);
            }
        });
    }

    /* ==========================================
       6. ANCHOR SMOOTH SCROLL FOR ENHANCED COMPATIBILITY
       ========================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== "#") {
                e.preventDefault();
                const targetEl = document.querySelector(href);
                if (targetEl) {
                    const offset = 80; // navbar offset
                    const targetPosition = targetEl.offsetTop - offset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            } else {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    });

});
