// Wait for DOM and Images to load
window.addEventListener('load', () => {
    // Loading Animation
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.visibility = 'hidden';
            }, 500);
        }, 1500); // 1.5s simulated loading time
    }

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Dummy Login Logic
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailField = document.getElementById('email');
            const email = emailField ? emailField.value : 'User@example.com';
            // Extract a display name from the email (e.g. 'john' from 'john@email.com')
            const username = email.split('@')[0];
            
            const roleSelect = document.getElementById('userRole');
            const role = roleSelect ? roleSelect.value : 'Administrator';
            
            // Simple dummy login - redirect to dashboard with role simulation
            localStorage.setItem('stackly_user', username);
            localStorage.setItem('stackly_role', role);
            window.location.href = 'dashboard.html';
        });
    }

    // Dummy Signup Logic
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameField = document.getElementById('fullname');
            const username = nameField ? nameField.value : 'New User';
            
            const roleSelect = document.getElementById('userRole');
            const role = roleSelect ? roleSelect.value : 'Administrator';
            
            // Redirect to dashboard
            localStorage.setItem('stackly_user', username);
            localStorage.setItem('stackly_role', role);
            window.location.href = 'dashboard.html';
        });
    }

    // Active Link Highlighting
    const currentPath = window.location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.nav-links a');
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            item.classList.add('active');
        }
    });

    // Populate Dashboard (if on dashboard page)
    const usernameDisplay = document.getElementById('dashboard-username');
    const roleDisplay = document.getElementById('dashboard-role');
    
    if (usernameDisplay) {
        const user = localStorage.getItem('stackly_user') || 'Admin';
        usernameDisplay.textContent = user;
    }
    
    if (roleDisplay) {
        const role = localStorage.getItem('stackly_role') || 'Administrator';
        roleDisplay.textContent = role;
    }

    // --- Advanced Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => observer.observe(el));

    // --- Stats Counter Animation ---
    const statsSection = document.getElementById('stats');
    let statsAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2500; // 2.5 seconds
            const increment = target / (duration / 16); // 16ms per frame
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current >= target) {
                    counter.innerText = target;
                } else {
                    counter.innerText = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                }
            };

            updateCounter();
        });
    }

    // --- Home Page Real-Time Simulation ---
    const rtNodes = document.getElementById('rt-nodes');
    const rtRequests = document.getElementById('rt-requests');
    const rtThreats = document.getElementById('rt-threats');

    if (rtNodes && rtRequests && rtThreats) {
        setInterval(() => {
            // Update Nodes
            let currentNodes = parseInt(rtNodes.innerText.replace(/,/g, ''));
            rtNodes.innerText = (currentNodes + Math.floor(Math.random() * 5)).toLocaleString();

            // Update Requests
            let currentReqs = parseInt(rtRequests.innerText.replace(/,/g, ''));
            rtRequests.innerText = (currentReqs + Math.floor(Math.random() * 500) - 250).toLocaleString();

            // Update Threats
            let currentThreats = parseInt(rtThreats.innerText.replace(/,/g, ''));
            rtThreats.innerText = (currentThreats + Math.floor(Math.random() * 10)).toLocaleString();

            // Randomize mini charts
            const pulseBars = document.querySelectorAll('.pulse-bar');
            pulseBars.forEach(bar => {
                const randomHeight = Math.floor(Math.random() * 70) + 30; // 30% to 100%
                bar.style.height = randomHeight + '%';
            });
        }, 2500);
    }

    // Reinitialize Lucide icons for dynamically added elements
    if (window.lucide) {
        window.lucide.createIcons();
    }
});
