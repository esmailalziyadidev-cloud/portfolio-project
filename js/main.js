document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- Header Scroll Effect ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Dark Mode Toggle ---
    const darkModeToggle = document.createElement('button');
    darkModeToggle.classList.add('dark-mode-toggle');
    darkModeToggle.innerHTML = '🌙';
    darkModeToggle.title = 'Toggle Dark Mode';
    document.body.appendChild(darkModeToggle);

    const setDarkMode = (isDark) => {
        if (isDark) {
            document.body.classList.add('dark-mode');
            darkModeToggle.innerHTML = '☀️';
            localStorage.setItem('darkMode', 'enabled');
        } else {
            document.body.classList.remove('dark-mode');
            darkModeToggle.innerHTML = '🌙';
            localStorage.setItem('darkMode', 'disabled');
        }
    };

    darkModeToggle.addEventListener('click', () => {
        setDarkMode(!document.body.classList.contains('dark-mode'));
    });

    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        setDarkMode(true);
    }

    // --- Section Fade-in on Scroll (Intersection Observer) ---
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.id === 'skills') {
                    animateSkills();
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // --- Skills Progress Bar Animation ---
    const animateSkills = () => {
        const skillItems = document.querySelectorAll('.skill-progress');
        skillItems.forEach(item => {
            const progressValue = parseInt(item.getAttribute('data-progress'), 10);
            const progressBar = item.querySelector('.progress-bar');
            const progressCounter = item.querySelector('.progress-counter');
            
            let counter = 0;
            const interval = setInterval(() => {
                if (counter >= progressValue) {
                    clearInterval(interval);
                } else {
                    counter++;
                    progressCounter.textContent = counter + '%';
                    progressBar.style.width = counter + '%';
                }
            }, 20);
        });
    };

    // --- Project Filtering ---
    const projectFilters = document.querySelectorAll('.project-filter');
    const projectCards = document.querySelectorAll('.project-card');

    projectFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            projectFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const shouldShow = filterValue === 'all' || card.classList.contains(filterValue);
                card.style.display = shouldShow ? 'block' : 'none';
            });
        });
    });

    // --- Contact Form Handling ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real application, you would send this data to a server.
            // For this example, we'll just log it and show a success message.
            const formData = new FormData(this);
            const formValues = Object.fromEntries(formData.entries());
            
            console.log('Form Data Submitted:', formValues);
            
            // Display a success message (a more modern approach than alert())
            alert('Your message has been sent successfully! We will contact you soon.');
            this.reset();
        });
    }
});
