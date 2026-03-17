// =============================================
// TODOSTA UNIFORMS - Interactive Features
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS Animation Library
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100,
        disable: 'mobile'
    });

    // =============================================
    // NAVIGATION
    // =============================================
    
    const navbar = document.getElementById('navbar');
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    const navLinksItems = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Sticky Navigation on Scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active navigation link based on scroll position
        updateActiveNavLink();
    });

    // Mobile Menu Toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Update Active Navigation Link on Scroll
    function updateActiveNavLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinksItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    }

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // =============================================
    // GALLERY FILTERING
    // =============================================
    
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    // Check if device is touch-enabled or mobile
    const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;

    // Show overlay by default on mobile/touch devices
    if (isMobile) {
        document.querySelectorAll('.gallery-overlay').forEach(overlay => {
            overlay.style.opacity = '1';
        });
    }

    // Intersection Observer to show overlay when card is visible
    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && isMobile) {
                const overlay = entry.target.querySelector('.gallery-overlay');
                if (overlay) {
                    overlay.style.opacity = '1';
                }
            }
        });
    }, { threshold: 0.1 });

    galleryItems.forEach(item => {
        galleryObserver.observe(item);
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease-in';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // =============================================
    // DETAIL SECTION NAVIGATION
    // =============================================
    
    const galleryGrid = document.getElementById('galleryGrid');
    const backToGallery = document.getElementById('backToGallery');
    const detailSections = document.querySelectorAll('.detail-section');
    const viewDetailsBtns = document.querySelectorAll('.view-details-btn');
    const backBtns = document.querySelectorAll('.back-btn');

    // Show detail section when clicking View Details
    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            showDetailSection(category);
        });
    });

    // Back button in detail sections
    backBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const backTo = this.getAttribute('data-back');
            if (backTo === 'gallery') {
                showGallery();
            }
        });
    });

    // Back to gallery button
    if (backToGallery) {
        backToGallery.addEventListener('click', showGallery);
    }

    function showDetailSection(category) {
        // Hide gallery
        if (galleryGrid) galleryGrid.style.display = 'none';
        
        // Hide gallery filters
        const galleryFilters = document.querySelector('.gallery-filters');
        if (galleryFilters) galleryFilters.style.display = 'none';
        
        // Hide back to gallery button when showing detail
        if (backToGallery) backToGallery.style.display = 'none';
        
        // Hide all detail sections first
        detailSections.forEach(section => {
            section.style.display = 'none';
        });
        
        // Show the selected detail section
        const detailSection = document.getElementById('detail-' + category);
        if (detailSection) {
            detailSection.style.display = 'block';
            detailSection.scrollIntoView({ behavior: 'smooth' });
            
            // Reinitialize AOS for new elements
            AOS.refresh();
        }
    }

    function showGallery() {
        // Show gallery
        if (galleryGrid) galleryGrid.style.display = 'grid';
        
        // Show gallery filters
        const galleryFilters = document.querySelector('.gallery-filters');
        if (galleryFilters) galleryFilters.style.display = 'flex';
        
        // Hide all detail sections
        detailSections.forEach(section => {
            section.style.display = 'none';
        });
        
        // Scroll to gallery
        const gallery = document.getElementById('gallery');
        if (gallery) {
            gallery.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // =============================================
    // CATEGORY ORDER FORM HANDLING
    // =============================================
    
    const categoryForms = document.querySelectorAll('.category-order-form');
    
    categoryForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const category = formData.get('category');
            
            // Build WhatsApp message
            let message = `Hello Todosta Uniforms, I would like to place an order for ${getCategoryName(category)} uniforms.\n\n`;
            
            // Add form data to message
            for (let [key, value] of formData.entries()) {
                if (key !== 'category' && key !== 'items') {
                    message += `${formatFieldName(key)}: ${value}\n`;
                }
            }
            
            // Handle checkboxes (items)
            const items = formData.getAll('items');
            if (items.length > 0) {
                message += `Items needed: ${items.join(', ')}\n`;
            }
            
            // Encode and redirect to WhatsApp
            const whatsappUrl = `https://wa.me/254700000000?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    });

    function getCategoryName(category) {
        const names = {
            'primary': 'Primary School',
            'kindergarten': 'Kindergarten',
            'jss': 'JSS & High School',
            'colleges': 'College & University',
            'corporate': 'Hotel & Corporate',
            'sports': 'Sports'
        };
        return names[category] || category;
    }

    function formatFieldName(field) {
        const names = {
            'parent_name': 'Name',
            'child_name': 'Child Name',
            'phone': 'Phone',
            'school': 'School',
            'class': 'Class/Level',
            'gender': 'Gender',
            'color': 'Color',
            'quantity': 'Quantity',
            'sizes': 'Sizes',
            'age': 'Age',
            'notes': 'Notes'
        };
        return names[field] || field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }

    // =============================================
    // MAGNETIC BUTTON EFFECT
    // =============================================
    
    const magneticBtns = document.querySelectorAll('.magnetic-btn');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
        });

        btn.addEventListener('mouseleave', function() {
            btn.style.transform = 'translate(0, 0) scale(1)';
        });
    });

    // =============================================
    // ORDER FORM HANDLING (Main Order Section)
    // =============================================
    
    const orderForm = document.getElementById('orderForm');

    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const institution = document.getElementById('institution').value;
            const quantity = document.getElementById('quantity').value;
            const message = document.getElementById('message').value;

            // Build WhatsApp message
            let whatsappMessage = `Hello Todosta Uniforms, I would like to place an order for uniforms.\n\n`;
            whatsappMessage += `Name: ${name}\n`;
            whatsappMessage += `Phone: ${phone}\n`;
            whatsappMessage += `Institution: ${institution}\n`;
            whatsappMessage += `Quantity: ${quantity}`;

            if (message.trim()) {
                whatsappMessage += `\nAdditional Details: ${message}`;
            }

            // Redirect to WhatsApp
            const whatsappUrl = `https://wa.me/254700000000?text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappUrl, '_blank');
        });
    }

    // =============================================
    // SCROLL REVEAL ANIMATIONS
    // =============================================
    
    const revealElements = document.querySelectorAll('.about-card, .gallery-item, .contact-card');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });

    // =============================================
    // HERO PARALLAX EFFECT
    // =============================================
    
    const hero = document.querySelector('.hero');
    const heroShapes = document.querySelectorAll('.shape');

    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            heroShapes.forEach((shape, index) => {
                const speed = 0.1 + (index * 0.05);
                shape.style.transform = `translateY(${scrollY * speed}px)`;
            });
        }
    });

    // =============================================
    // BUTTON CLICK BOUNCE EFFECT
    // =============================================
    
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // =============================================
    // SCROLL PROGRESS INDICATOR
    // =============================================
    
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #d69e2e, #ecc94b);
        width: 0%;
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // =============================================
    // KEYBOARD ACCESSIBILITY
    // =============================================
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close mobile menu if open
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });

    // =============================================
    // PERFORMANCE: DEFER NON-CRITICAL ANIMATIONS
    // =============================================
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        document.querySelectorAll('*').forEach(el => {
            el.style.transition = 'none !important';
            el.style.animation = 'none !important';
        });
    }

    console.log('Todosta Uniforms website initialized successfully!');
});