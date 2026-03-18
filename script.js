document.addEventListener('DOMContentLoaded', () => {
    // --- Custom Cursor ---
    const cursorDot = document.getElementById('cursor-dot');
    const cursorGlow = document.getElementById('cursor-glow');
    
    let mouseX = 0;
    let mouseY = 0;
    let isMoving = false;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (!isMoving) {
            window.requestAnimationFrame(updateCursor);
            isMoving = true;
        }
    });

    function updateCursor() {
        // Dot follows instantly
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
        
        // Glow follows with a slight delay
        cursorGlow.animate({
            left: `${mouseX}px`,
            top: `${mouseY}px`
        }, { duration: 500, fill: "forwards" });
        
        isMoving = false;
    }
    
    // Hover effect on interactive elements
    const linksAndButtons = document.querySelectorAll('a, button, .interactive');
    linksAndButtons.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.style.transform = 'translate(-50%, -50%) scale(0.5)';
            cursorGlow.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorGlow.style.background = 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, transparent 70%)';
        });
        el.addEventListener('mouseleave', () => {
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorGlow.style.background = 'radial-gradient(circle, rgba(14, 165, 233, 0.4) 0%, transparent 70%)';
        });
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // --- ScrollReveal Initialization ---
    const sr = ScrollReveal({
        duration: 1200,
        distance: '80px',
        easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)',
        reset: false
    });
    
    sr.reveal('.reveal-bottom', { origin: 'bottom', interval: 150 });
    sr.reveal('.reveal-left', { origin: 'left', distance: '120px' });
    sr.reveal('.reveal-right', { origin: 'right', distance: '120px' });
    sr.reveal('.reveal-scale', { scale: 0.5, opacity: 0, origin: 'bottom', distance: '20px', interval: 100 });
    sr.reveal('.reveal-rotate', { rotate: { x: 0, y: 80, z: 0 }, distance: '100px', interval: 200 });

    // --- Scroll Active Link & Back to Top ---
    const sections = document.querySelectorAll('section[id]');
    const backToTopBtn = document.getElementById('back-to-top');
    
    // Cache nav links to improve time complexity during scroll events (O(1) lookup per section)
    const navLinksMap = new Map();
    sections.forEach(section => {
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href*="#${id}"]`);
        if (link) navLinksMap.set(section, link);
    });
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        // Active Link
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const navLink = navLinksMap.get(current);
            
            if(navLink) {
                if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
        
        // Back to top visibility
        if(scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // --- Typed.js Initialization ---
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'Software Developer',
                'Java Full Stack Developer',
                'Tech Enthusiast'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            cursorChar: '<span class="highlight">|</span>',
            autoInsertCss: true
        });
    }

    // --- Particles.js Initialization ---
    particlesJS('particles-js', {
      "particles": {
        "number": {
          "value": 80,
          "density": {
            "enable": true,
            "value_area": 800
          }
        },
        "color": {
          "value": ["#00ffcc", "#b300ff", "#ff007f"]
        },
        "shape": {
          "type": "circle",
          "stroke": {
            "width": 0,
            "color": "#000000"
          },
          "polygon": {
            "nb_sides": 6
          }
        },
        "opacity": {
          "value": 0.4,
          "random": true,
          "anim": {
            "enable": true,
            "speed": 1,
            "opacity_min": 0.1,
            "sync": false
          }
        },
        "size": {
          "value": 4,
          "random": true,
          "anim": {
            "enable": true,
            "speed": 2,
            "size_min": 0.1,
            "sync": false
          }
        },
        "line_linked": {
          "enable": true,
          "distance": 150,
          "color": "#00ffcc",
          "opacity": 0.2,
          "width": 1.5
        },
        "move": {
          "enable": true,
          "speed": 1,
          "direction": "none",
          "random": true,
          "straight": false,
          "out_mode": "out",
          "bounce": false,
          "attract": {
            "enable": false,
            "rotateX": 600,
            "rotateY": 1200
          }
        }
      },
      "interactivity": {
        "detect_on": "canvas",
        "events": {
          "onhover": {
            "enable": true,
            "mode": "grab"
          },
          "onclick": {
            "enable": true,
            "mode": "push"
          },
          "resize": true
        },
        "modes": {
          "grab": {
            "distance": 140,
            "line_linked": {
              "opacity": 0.5
            }
          },
          "bubble": {
            "distance": 400,
            "size": 40,
            "duration": 2,
            "opacity": 8,
            "speed": 3
          },
          "repulse": {
            "distance": 200,
            "duration": 0.4
          },
          "push": {
            "particles_nb": 4
          },
          "remove": {
            "particles_nb": 2
          }
        }
      },
      "retina_detect": true
    });

    // --- EmailJS Contact Form Handler ---
    // Initialize EmailJS with your public key
    emailjs.init('5KCLVeLU-m2IGHd9u');
    
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            try {
                const response = await emailjs.send('service_kt5bdxl', '__ejs-test-mail-service__', {
                    from_name: name,
                    from_email: email,
                    message: message,
                    to_email: 'jeevakrish04@gmail.com'
                });
                
                if(response.status === 200) {
                    // Success message
                    submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent!';
                    submitBtn.style.background = 'linear-gradient(135deg, #00ffcc, #00cc99)';
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Reset button after 3 seconds
                    setTimeout(() => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnText;
                        submitBtn.style.background = '';
                    }, 3000);
                }
            } catch (error) {
                console.error('Email send error:', error);
                submitBtn.innerHTML = '<i class="fas fa-exclamation-circle"></i> Error Sending';
                submitBtn.style.background = 'linear-gradient(135deg, #ff4444, #cc0000)';
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.style.background = '';
                }, 3000);
            }
        });
    }
});
