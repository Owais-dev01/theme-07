gsap.registerPlugin(ScrollTrigger);


window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scroll');
    } else {
        navbar.classList.remove('scroll');
    }
});


gsap.to('.hero-title', {
    duration: 1,
    opacity: 1,
    y: 0,
    delay: 0.3,
});


gsap.utils.toArray('.project-card').forEach((card, index) => {
    gsap.to(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none none',
        },
        duration: 0.8,
        opacity: 1,
        y: 0,
        delay: index * 0.1,
    });
    gsap.set(card, { opacity: 0, y: 30 });
});


gsap.utils.toArray('.progress').forEach((bar) => {
    const width = bar.style.width;
    gsap.set(bar, { width: 0 });

    gsap.to(bar, {
        scrollTrigger: {
            trigger: bar.closest('.skill-category'),
            start: 'top 80%',
            toggleActions: 'play none none none',
        },
        duration: 1.5,
        width: width,
        ease: 'power2.out',
    });
});


gsap.utils.toArray('.stat').forEach((stat, index) => {
    gsap.to(stat, {
        scrollTrigger: {
            trigger: '.about-stats',
            start: 'top 80%',
            toggleActions: 'play none none none',
        },
        duration: 0.8,
        opacity: 1,
        y: 0,
        delay: index * 0.1,
    });
    gsap.set(stat, { opacity: 0, y: 20 });
});


gsap.utils.toArray('.section-title').forEach((title) => {
    gsap.to(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            toggleActions: 'play none none none',
        },
        duration: 0.8,
        opacity: 1,
        y: 0,
    });
    gsap.set(title, { opacity: 0, y: 20 });
});



const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');


hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});


navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});


document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});



navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            gsap.to(window, {
                duration: 0.8,
                scrollTo: {
                    y: targetSection,
                    offsetY: 80,
                },
                ease: 'power2.inOut',
            });
        }


        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});


window.addEventListener('scroll', () => {
    let currentSection = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === currentSection) {
            link.classList.add('active');
        }
    });
});



const testimonialsSwiper = new Swiper('.testimonials-slider', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    effect: 'fade',
    fadeEffect: {
        crossFade: true,
    },
    breakpoints: {
        768: {
            slidesPerView: 1,
            spaceBetween: 30,
        }
    }
});



const contactForm = document.getElementById('contactForm');
const formStatus = document.querySelector('.form-status');
const formInputs = contactForm.querySelectorAll('input, textarea');


function validateForm() {
    let isValid = true;

    formInputs.forEach(input => {
        const formGroup = input.closest('.form-group');
        const errorSpan = formGroup.querySelector('.form-error');

        if (!input.value.trim()) {
            formGroup.classList.add('error');
            errorSpan.textContent = `${input.placeholder} is required`;
            isValid = false;
        } else if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                formGroup.classList.add('error');
                errorSpan.textContent = 'Please enter a valid email';
                isValid = false;
            } else {
                formGroup.classList.remove('error');
                errorSpan.textContent = '';
            }
        } else {
            formGroup.classList.remove('error');
            errorSpan.textContent = '';
        }
    });

    return isValid;
}


formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        const formGroup = input.closest('.form-group');
        const errorSpan = formGroup.querySelector('.form-error');

        if (!input.value.trim()) {
            formGroup.classList.add('error');
            errorSpan.textContent = `${input.placeholder} is required`;
        } else if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                formGroup.classList.add('error');
                errorSpan.textContent = 'Please enter a valid email';
            } else {
                formGroup.classList.remove('error');
                errorSpan.textContent = '';
            }
        } else {
            formGroup.classList.remove('error');
            errorSpan.textContent = '';
        }
    });

    input.addEventListener('focus', () => {
        const formGroup = input.closest('.form-group');
        formGroup.classList.remove('error');
    });
});


contactForm.addEventListener('submit', (e) => {
    e.preventDefault();


    formStatus.classList.remove('success', 'error');
    formStatus.textContent = '';


    if (!validateForm()) {
        formStatus.classList.add('error');
        formStatus.textContent = 'Please fill in all fields correctly';
        return;
    }


    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim(),
        timestamp: new Date().toISOString(),
        id: Date.now()
    };

    try {

        const existingMessages = JSON.parse(localStorage.getItem('contactMessages')) || [];


        existingMessages.push(formData);


        localStorage.setItem('contactMessages', JSON.stringify(existingMessages));


        formStatus.classList.add('success');
        formStatus.textContent = '✓ Thank you! Your message has been saved. I will get back to you soon!';


        gsap.to(formStatus, {
            duration: 0.5,
            opacity: 1,
            y: 0,
        });


        contactForm.reset();


        console.log('Message saved to localStorage:', formData);
        console.log('All messages:', existingMessages);


        setTimeout(() => {
            gsap.to(formStatus, {
                duration: 0.5,
                opacity: 0,
                y: 10,
                onComplete: () => {
                    formStatus.classList.remove('success', 'error');
                    formStatus.textContent = '';
                }
            });
        }, 5000);

    } catch (error) {
        console.error('Error saving message:', error);
        formStatus.classList.add('error');
        formStatus.textContent = '✗ An error occurred. Please try again.';

        gsap.to(formStatus, {
            duration: 0.5,
            opacity: 1,
            y: 0,
        });
    }
});




window.addEventListener('load', () => {

    gsap.to('.nav-link', {
        duration: 0.6,
        opacity: 1,
        y: 0,
        stagger: 0.1,
        delay: 0.2,
    });
    gsap.set('.nav-link', { opacity: 0, y: -10 });


    const timeline = gsap.timeline();
    timeline.to('.hero-subtitle', { duration: 0.8, opacity: 1, y: 0 }, 0.2);
    timeline.to('.hero-description', { duration: 0.8, opacity: 1, y: 0 }, 0.3);
    timeline.to('.hero-buttons .btn', {
        duration: 0.8,
        opacity: 1,
        y: 0,
        stagger: 0.1
    }, 0.4);

    gsap.set('.hero-subtitle, .hero-description', { opacity: 0, y: 20 });
    gsap.set('.hero-buttons .btn', { opacity: 0, y: 20 });
});


const heroSection = document.querySelector('.hero');
if (heroSection) {
    gsap.to('.floating-shapes', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
                gsap.to('.floating-shapes', { y: self.getVelocity() * -0.05 });
            }
        }
    });
}




window.viewSavedMessages = function() {
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    console.table(messages);
    return messages;
};


window.clearSavedMessages = function() {
    localStorage.removeItem('contactMessages');
    console.log('All saved messages cleared');
};


window.addEventListener('load', () => {
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    if (messages.length > 0) {
        console.log('Saved contact messages:', messages);
    }
});




const interactiveElements = document.querySelectorAll('.project-link, .social-icon, .tag');

interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', (e) => {
        gsap.to(element, {
            duration: 0.3,
            scale: 1.05,
            overwrite: 'auto'
        });
    });

    element.addEventListener('mouseleave', (e) => {
        gsap.to(element, {
            duration: 0.3,
            scale: 1,
            overwrite: 'auto'
        });
    });
});




const scrollButton = document.createElement('button');
scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollButton.className = 'scroll-to-top';
scrollButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #6366f1, #ec4899);
    border: none;
    border-radius: 50%;
    color: white;
    font-size: 1.25rem;
    cursor: pointer;
    display: none;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
`;

document.body.appendChild(scrollButton);


window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollButton.style.display = 'flex';
        scrollButton.style.alignItems = 'center';
        scrollButton.style.justifyContent = 'center';
    } else {
        scrollButton.style.display = 'none';
    }
});


scrollButton.addEventListener('click', () => {
    gsap.to(window, {
        duration: 1,
        scrollTo: {
            y: 0
        },
        ease: 'power2.inOut'
    });
});

scrollButton.addEventListener('mouseenter', () => {
    gsap.to(scrollButton, {
        duration: 0.3,
        scale: 1.1,
        boxShadow: '0 8px 25px rgba(99, 102, 241, 0.5)'
    });
});

scrollButton.addEventListener('mouseleave', () => {
    gsap.to(scrollButton, {
        duration: 0.3,
        scale: 1,
        boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)'
    });
});




gsap.set('body', { opacity: 0 });
gsap.to('body', {
    duration: 0.8,
    opacity: 1,
    delay: 0.2,
});




function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}




window.addEventListener('scroll', throttle(() => {

}, 100));



console.log('%cPortfolio Website Loaded Successfully! 🎉', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%cTo view saved contact messages, run: viewSavedMessages()', 'color: #ec4899; font-size: 14px;');
console.log('%cTo clear saved messages, run: clearSavedMessages()', 'color: #f59e0b; font-size: 14px;');
console.log('%cForm data is automatically saved to localStorage!', 'color: #10b981; font-size: 14px;');