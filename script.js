// ========================================
// AURUM HEALTH — Interactive Features v2
// ========================================

document.addEventListener('DOMContentLoaded', () => {

  // ----- PRELOADER -----
  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.classList.add('hidden');
  });

  // ----- PARTICLES (Hero Background) -----
  const particlesContainer = document.getElementById('particles-js');
  if (particlesContainer) {
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      const size = Math.random() * 6 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.opacity = Math.random() * 0.3 + 0.1;
      particlesContainer.appendChild(particle);
    }
  }

  // ----- SCROLL PROGRESS BAR -----
  const progressBar = document.getElementById('progressBar');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = progress + '%';
  });

  // ----- BACK TO TOP BUTTON -----
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ----- NAVBAR SCROLL EFFECT -----
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ----- MOBILE HAMBURGER -----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ----- ACTIVE NAV LINK -----
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a:not(.btn-nav):not(.theme-toggle)');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navAnchors.forEach(anchor => {
      anchor.classList.remove('active');
      if (anchor.getAttribute('href') === `#${current}`) {
        anchor.classList.add('active');
      }
    });
  });

  // ----- THEME TOGGLE (Dark/Light) -----
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  const currentTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', currentTheme);
  themeToggle.innerHTML = currentTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

  themeToggle.addEventListener('click', () => {
    const theme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  });

  // ----- SCROLL REVEAL (Intersection Observer) -----
  const revealElements = document.querySelectorAll(
    '.expertise-card, .blog-card, .timeline-item, .testimonial-item, ' +
    '.about-features .feature, .about-skills .skill-item, .contact-item, ' +
    '.faq-item, .stat'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 60);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275), transform 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    revealObserver.observe(el);
  });

  // ----- COUNTER ANIMATION (Hero Stats & Impact) -----
  const counters = document.querySelectorAll('.stat-number, .impact-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        if (!isNaN(target) && target > 0) {
          let current = 0;
          const increment = Math.max(1, Math.ceil(target / 70));
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            entry.target.textContent = current;
          }, 20);
        }
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ----- SKILL BARS ANIMATION -----
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        entry.target.style.width = width + '%';
      }
    });
  }, { threshold: 0.4 });

  skillFills.forEach(fill => skillObserver.observe(fill));

  // ----- TESTIMONIALS CAROUSEL -----
  const testimonials = [
    { quote: "Aurum Health's innovative approach has transformed our ICU outcomes. Their critical care portfolio is unmatched.", author: "Dr. Meera Sharma", role: "Chief Intensivist, Apollo Hospitals" },
    { quote: "The nephrology division provided us with early‑stage CKD therapies that changed our patients' lives.", author: "Dr. Rajan Nair", role: "Director, Kidney Care Centre" },
    { quote: "We have seen remarkable results with their cardio metabolic products – quality and consistency are top‑notch.", author: "Dr. Sonali Desai", role: "Cardiologist, Fortis Healthcare" }
  ];

  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('testimonialDots');
  let currentIndex = 0;

  function renderTestimonials() {
    track.innerHTML = testimonials.map(t => `
      <div class="testimonial-item">
        <div class="quote">“${t.quote}”</div>
        <div class="author">${t.author}</div>
        <div class="role">${t.role}</div>
      </div>
    `).join('');

    dotsContainer.innerHTML = testimonials.map((_, i) => `
      <button class="${i === 0 ? 'active' : ''}" data-index="${i}"></button>
    `).join('');

    document.querySelectorAll('.testimonial-dots button').forEach(btn => {
      btn.addEventListener('click', () => {
        currentIndex = parseInt(btn.dataset.index);
        updateCarousel();
      });
    });
  }

  function updateCarousel() {
    const itemWidth = track.children[0]?.offsetWidth || 0;
    track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
    document.querySelectorAll('.testimonial-dots button').forEach((btn, i) => {
      btn.classList.toggle('active', i === currentIndex);
    });
  }

  renderTestimonials();

  // Auto slide
  let autoSlide = setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    updateCarousel();
  }, 5000);

  const slider = document.querySelector('.testimonial-slider');
  slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
  slider.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => {
      currentIndex = (currentIndex + 1) % testimonials.length;
      updateCarousel();
    }, 5000);
  });

  // Window resize update
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateCarousel, 200);
  });

  // ----- FAQ ACCORDION -----
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  // ----- TILT EFFECT (Expertise Cards) -----
  const cards = document.querySelectorAll('.expertise-card[data-tilt]');
  if (window.innerWidth > 768) {
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 12;
        const rotateY = (centerX - x) / 12;
        card.style.transform =
          `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  // ----- CONTACT FORM VALIDATION -----
  const contactForm = document.getElementById('contactForm');
  const formError = document.getElementById('formError');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('input[type="text"]');
    const email = contactForm.querySelector('input[type="email"]');
    const message = contactForm.querySelector('textarea');
    let errors = [];

    if (!name.value.trim()) errors.push('Name is required.');
    if (!email.value.trim() || !email.value.includes('@')) errors.push('Valid email is required.');
    if (!message.value.trim()) errors.push('Message is required.');

    if (errors.length > 0) {
      formError.textContent = errors.join(' ');
      formError.style.color = '#e74c3c';
      return;
    }

    formError.textContent = '';
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    setTimeout(() => {
      alert('Thank you for your message! We\'ll get back to you within 24 hours.');
      contactForm.reset();
      btn.innerHTML = originalText;
      btn.disabled = false;
    }, 1500);
  });

  // ----- NEWSLETTER FORM -----
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input.value.trim()) {
        alert('Thank you for subscribing to our newsletter!');
        input.value = '';
      } else {
        alert('Please enter your email address.');
      }
    });
  }

  // ----- SMOOTH SCROLL FOR ANCHOR LINKS -----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '#home') {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offsetTop = target.offsetTop - 80;
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
      }
    });
  });

  console.log('✨ Aurum Health — enhanced website ready.');
});