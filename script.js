// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') {
                return;
            }

            e.preventDefault();
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active navigation highlighting
    window.addEventListener('scroll', function() {
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Animate stats numbers on scroll
    const observerOptions = {
        threshold: 0.7,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    animateNumber(stat);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const statsSection = document.querySelector('.vision-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    
    // Number animation function
    function animateNumber(element) {
        // Skip animation for non-numeric elements
        if (element.hasAttribute('data-non-numeric')) {
            return;
        }
        
        const target = element.textContent;
        const isPercentage = target.includes('%');
        const isPlus = target.includes('+');
        const numericValue = parseInt(target.replace(/[^0-9]/g, ''));
        
        // Skip if no numeric value found
        if (isNaN(numericValue)) {
            return;
        }
        
        let current = 0;
        const increment = numericValue / 60; // Animation duration
        const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
                current = numericValue;
                clearInterval(timer);
            }
            
            let displayValue = Math.floor(current);
            if (isPercentage) {
                displayValue += '%';
            } else if (isPlus) {
                displayValue += '+';
            }
            
            element.textContent = displayValue;
        }, 16); // ~60fps
    }
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('.value-item, .story-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Simple form validation for email links
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // You could add analytics tracking here
            console.log('Email contact initiated');
        });
    });
    
    // Add loading animation for hero section
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroButtons = document.querySelector('.hero-buttons');
    
    if (heroTitle && heroSubtitle && heroButtons) {
        // Initial state
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(30px)';
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(30px)';
        heroButtons.style.opacity = '0';
        heroButtons.style.transform = 'translateY(30px)';
        
        // Animate in
        setTimeout(() => {
            heroTitle.style.transition = 'all 0.8s ease';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 200);
        
        setTimeout(() => {
            heroSubtitle.style.transition = 'all 0.8s ease';
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 400);
        
        setTimeout(() => {
            heroButtons.style.transition = 'all 0.8s ease';
            heroButtons.style.opacity = '1';
            heroButtons.style.transform = 'translateY(0)';
        }, 600);
    }
    
    // Infographics animations
    const infographicsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const infographicCard = entry.target;
                
                // Animate progress bars
                const progressFill = infographicCard.querySelector('.progress-fill');
                if (progressFill) {
                    const percentage = progressFill.getAttribute('data-percentage');
                    setTimeout(() => {
                        progressFill.style.width = percentage + '%';
                    }, 300);
                }
                
                // Animate circular progress
                const circularProgress = infographicCard.querySelector('.circular-progress path:last-child');
                if (circularProgress) {
                    setTimeout(() => {
                        circularProgress.style.strokeDashoffset = '0';
                    }, 500);
                }
                
                // Animate numbers in infographics
                const numbers = infographicCard.querySelectorAll('.stat-number, .impact-number');
                numbers.forEach((number, index) => {
                    setTimeout(() => {
                        animateInfographicNumber(number);
                    }, 700 + (index * 100));
                });
                
                infographicsObserver.unobserve(infographicCard);
            }
        });
    }, observerOptions);
    
    const infographicCards = document.querySelectorAll('.infographic-card');
    infographicCards.forEach(card => {
        infographicsObserver.observe(card);
    });
    
    function animateInfographicNumber(element) {
        const target = element.textContent;
        const isPercentage = target.includes('%');
        const isPlus = target.includes('+');
        const isDollar = target.includes('$');
        const isK = target.includes('K');
        const numericValue = parseInt(target.replace(/[^0-9]/g, ''));
        
        if (isNaN(numericValue)) {
            return;
        }
        
        let current = 0;
        const increment = numericValue / 40;
        const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
                current = numericValue;
                clearInterval(timer);
            }
            
            let displayValue = Math.floor(current);
            if (isPercentage) {
                displayValue += '%';
            } else if (isPlus) {
                displayValue += '+';
            } else if (isDollar) {
                displayValue = '$' + displayValue;
            }
            if (isK) {
                displayValue += 'K';
            }
            
            element.textContent = displayValue;
        }, 20);
    }
    
    // Success and error message functions for referral form
    function showReferralSuccess() {
        const form = document.getElementById('referralForm');
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.innerHTML = `
            <div style="background: #10B981; color: white; padding: 1rem; border-radius: 8px; margin-top: 1rem; text-align: center;">
                <i class="fas fa-check-circle" style="margin-right: 0.5rem;"></i>
                Referral submitted successfully! Our team will follow up within 72 hours to schedule intake.
            </div>
        `;
        
        form.appendChild(successMessage);
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth' });
        
        // Remove success message after 10 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 10000);
    }
    
    function showReferralError(message) {
        const form = document.getElementById('referralForm');
        const errorMessage = document.createElement('div');
        errorMessage.className = 'form-error';
        errorMessage.innerHTML = `
            <div style="background: #EF4444; color: white; padding: 1rem; border-radius: 8px; margin-top: 1rem; text-align: center;">
                <i class="fas fa-exclamation-circle" style="margin-right: 0.5rem;"></i>
                ${message}
            </div>
        `;
        
        form.appendChild(errorMessage);
        
        // Scroll to error message
        errorMessage.scrollIntoView({ behavior: 'smooth' });
        
        // Remove error message after 10 seconds
        setTimeout(() => {
            errorMessage.remove();
        }, 10000);
    }
    
    // Video background fallback
    const heroVideo = document.getElementById('heroVideo');
    if (heroVideo) {
        heroVideo.muted = true;
        heroVideo.loop = true;
        heroVideo.playsInline = true;

        const playHeroVideo = () => {
            const playPromise = heroVideo.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => {
                    // Autoplay may be delayed until the browser allows muted playback.
                });
            }
        };

        const restartHeroVideo = () => {
            if (!Number.isNaN(heroVideo.duration) && heroVideo.duration > 0) {
                heroVideo.currentTime = 0;
            }
            playHeroVideo();
        };

        heroVideo.addEventListener('error', function() {
            // If video fails to load, add a fallback background
            const heroSection = document.querySelector('.hero');
            heroSection.style.background = 'linear-gradient(135deg, #1e293b 0%, #FF6B35 100%)';
            this.style.display = 'none';
        });
        
        // Add loading state
        heroVideo.addEventListener('loadstart', function() {
            const overlay = document.querySelector('.video-overlay');
            overlay.style.opacity = '0.3';
        });
        
        heroVideo.addEventListener('canplay', function() {
            const overlay = document.querySelector('.video-overlay');
            overlay.style.opacity = '1';
            playHeroVideo();
        });

        heroVideo.addEventListener('ended', restartHeroVideo);

        heroVideo.addEventListener('timeupdate', function() {
            if (heroVideo.duration && heroVideo.duration - heroVideo.currentTime < 0.2) {
                restartHeroVideo();
            }
        });

        document.addEventListener('visibilitychange', function() {
            if (!document.hidden && heroVideo.paused) {
                playHeroVideo();
            }
        });
    }
});

// Add scroll-based navbar background opacity
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const scrolled = window.scrollY > 50;
    
    if (scrolled) {
        navbar.style.background = '#ffffff';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = '#ffffff';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

// Modal and Form Handling
document.addEventListener('DOMContentLoaded', function() {
    // Modal functionality
    const contactModal = document.getElementById('contactModal');
    const referralModal = document.getElementById('referralModal');
    const contactModalBtn = document.getElementById('contactModalBtn');
    const referralModalBtns = document.querySelectorAll('#referralModalBtn, .referral-trigger');

    function openModal(modal) {
        if (!modal) return;
        modal.classList.remove('hidden');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modal) {
        if (!modal) return;
        modal.classList.add('hidden');
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    // Open contact modal
    if (contactModalBtn) {
        contactModalBtn.addEventListener('click', function(event) {
            event.preventDefault();
            openModal(contactModal);
        });
    }
    
    // Open referral modal
    referralModalBtns.forEach(function(referralModalBtn) {
        referralModalBtn.addEventListener('click', function(event) {
            event.preventDefault();
            openModal(referralModal);
        });
    });
    
    // Close modals
    const closeButtons = document.querySelectorAll('.close, .modal-close');
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            closeModal(contactModal);
            closeModal(referralModal);
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === contactModal) {
            closeModal(contactModal);
        }
        if (e.target === referralModal) {
            closeModal(referralModal);
        }
    });
    
    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // Get CSRF token
        fetch('csrf-token.php?ajax=1')
            .then(response => response.json())
            .then(data => {
                document.getElementById('contact_csrf_token').value = data.token;
            });
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const messageDiv = document.getElementById('contact-message');
            
            // Disable submit button
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';

            // Execute reCAPTCHA
            grecaptcha.execute('6LduHpwrAAAAALAKSODEJY2NUEm-DWnE57Tda-tI', {action: 'contact'})
            .then(function(token) {
                const formData = new FormData(contactForm);
                formData.append('recaptcha_token', token);
                
                return fetch('contact-handler.php', {
                    method: 'POST',
                    body: formData
                });
            })
            .then(response => response.json())
            .then(data => {
                messageDiv.style.display = 'block';
                messageDiv.className = 'contact-message ' + (data.success ? 'success' : 'error');
                messageDiv.textContent = data.message;
                
                if (data.success) {
                    contactForm.reset();
                    // Close modal after 2 seconds on success
                    setTimeout(() => {
                        closeModal(contactModal);
                    }, 2000);
                }
            })
            .catch(error => {
                messageDiv.style.display = 'block';
                messageDiv.className = 'contact-message error';
                messageDiv.textContent = 'An error occurred. Please try again or contact us directly.';
            })
            .finally(() => {
                submitButton.disabled = false;
                submitButton.textContent = 'Send Message';
            });
        });
    }
    
    // Referral Form Handling
    const referralForm = document.getElementById('referralForm');
    if (referralForm) {
        function openReferralEmailFallback(formData) {
            const lines = [
                'New Referral Submission',
                '',
                'REFERRER INFORMATION:',
                'Name: ' + (formData.get('referrerName') || ''),
                'Email: ' + (formData.get('referrerEmail') || ''),
                'Phone: ' + (formData.get('referrerPhone') || 'Not provided'),
                'Organization: ' + (formData.get('referrerOrganization') || ''),
                '',
                'PARTICIPANT INFORMATION:',
                'Name: ' + (formData.get('participantName') || ''),
                'Age: ' + (formData.get('participantAge') || ''),
                'Expected Release Date: ' + (formData.get('releaseDate') || ''),
                'Current Facility: ' + (formData.get('facility') || 'Not specified'),
                '',
                'REFERRAL DETAILS:',
                'Reason for Referral: ' + (formData.get('referralReason') || ''),
                'Urgency Level: ' + (formData.get('urgency') || ''),
                'Additional Notes: ' + (formData.get('additionalNotes') || 'None')
            ];
            const subject = encodeURIComponent('New Referral Submission - IRF');
            const body = encodeURIComponent(lines.join('\n'));
            window.location.href = 'mailto:foundation@incarcerationrestoration.org?subject=' + subject + '&body=' + body;
        }

        // Get CSRF token
        fetch('csrf-token.php?ajax=1')
            .then(response => response.json())
            .then(data => {
                document.getElementById('referral_csrf_token').value = data.token;
            });
        
        referralForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = referralForm.querySelector('button[type="submit"]');
            const messageDiv = document.getElementById('referral-message');
            
            // Disable submit button
            submitButton.disabled = true;
            submitButton.textContent = 'Submitting...';

            // Execute reCAPTCHA
            grecaptcha.execute('6LduHpwrAAAAALAKSODEJY2NUEm-DWnE57Tda-tI', {action: 'referral'})
            .then(function(token) {
                const formData = new FormData(referralForm);
                formData.append('recaptcha_token', token);
                
                return fetch('referral-handler.php', {
                    method: 'POST',
                    body: formData
                });
            })
            .then(response => response.json())
            .then(data => {
                messageDiv.style.display = 'block';
                messageDiv.className = 'referral-message ' + (data.success ? 'success' : 'error');
                messageDiv.textContent = data.message;
                
                if (data.success) {
                    referralForm.reset();
                    // Close modal after 2 seconds on success
                    setTimeout(() => {
                        closeModal(referralModal);
                    }, 2000);
                } else {
                    openReferralEmailFallback(new FormData(referralForm));
                }
            })
            .catch(error => {
                messageDiv.style.display = 'block';
                messageDiv.className = 'referral-message error';
                messageDiv.textContent = 'Email service is unavailable. Opening a prefilled referral email instead.';
                openReferralEmailFallback(new FormData(referralForm));
            })
            .finally(() => {
                submitButton.disabled = false;
                submitButton.textContent = 'Submit Referral';
            });
        });
    }
}); 
