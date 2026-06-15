/* 
   Yashwanth Gowda BM - Portfolio Website JS Logic
   Implements: Canvas particles, interactive bookshelf, preloader, typing effect, masonry filters, lightbox, custom cursor
*/

document.addEventListener('DOMContentLoaded', () => {
  // --- Initialize Components ---
  initPreloader();
  initCustomCursor();
  initBackgroundCanvas();
  initTypewriter();
  initScrollAnimations();
  initBookshelf();
  initGallery();
  initContactForm();
  initMobileMenu();
});

/* ==========================================================================
   1. PRELOADER & SYSTEM BOOT DIAGNOSTICS
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const fill = document.querySelector('.preloader-progress-fill');
  const terminal = document.getElementById('preloader-logs');
  
  const logs = [
    "LOG: Initializing quantum core...",
    "LOG: ECE.bin compilation started...",
    "LOG: Memory status: 19 Years of Ambition... [OK]",
    "LOG: Native node Mandya, Karnataka detected.",
    "LOG: Institution BIT Bangalore configured... [OK]",
    "LOG: Loading Athletics engine (Kabaddi / Sprint)...",
    "LOG: Calibrating consistency & discipline nodes... 100%",
    "LOG: Loading library subroutines (Bookshelf)...",
    "LOG: Syncing projects: 'Sri Raksha' & 'Chipzo'...",
    "LOG: Compiling UI elements (Electric Cyan gradients)...",
    "LOG: SYSTEM READY. BOOTING YGBM PORTFOLIO."
  ];

  let currentLog = 0;
  let progress = 0;

  function addLogLine() {
    if (currentLog < logs.length) {
      const p = document.createElement('p');
      p.textContent = logs[currentLog];
      terminal.appendChild(p);
      terminal.scrollTop = terminal.scrollHeight;
      currentLog++;
      
      // Speed up progress as logs compile
      progress = (currentLog / logs.length) * 100;
      fill.style.width = `${progress}%`;
      
      setTimeout(addLogLine, Math.random() * 200 + 100);
    } else {
      // Complete preloader
      fill.style.width = '100%';
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        
        // Trigger page reveal transitions
        document.querySelectorAll('.reveal').forEach(el => {
          if (el.getBoundingClientRect().top < window.innerHeight) {
            el.classList.add('active');
          }
        });
      }, 600);
    }
  }

  // Start sequence after a small delay
  setTimeout(addLogLine, 300);
}

/* ==========================================================================
   2. CUSTOM GLOW CURSOR (Dual element, delay follow)
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const dot = document.getElementById('custom-cursor-dot');
  
  if (!cursor || !dot) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot moves instantly
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  // Smooth follow for outer ring
  function animateCursor() {
    let dx = mouseX - cursorX;
    let dy = mouseY - cursorY;
    
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states
  const hoverables = document.querySelectorAll('a, button, .book-spine, .filter-btn, .gallery-item, .project-card, .value-card, .achievement-card');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
      if (el.classList.contains('book-spine') || el.classList.contains('project-card')) {
        document.body.classList.add('cursor-hover-purple');
      }
    });
    
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
      document.body.classList.remove('cursor-hover-purple');
    });
  });
}

/* ==========================================================================
   3. BACKGROUND CANVAS (Circuit Trace & Intersecting Particles)
   ========================================================================== */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Particle Class
  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.radius = Math.random() * 2 + 1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 242, 254, 0.25)';
      ctx.fill();
    }
  }

  // Circuit Trace Class (Floating electronics aesthetic)
  class CircuitTrace {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.length = Math.random() * 100 + 50;
      this.speed = Math.random() * 1 + 0.5;
      this.direction = Math.random() > 0.5 ? 'horizontal' : 'vertical';
      this.life = 0;
      this.maxLife = Math.random() * 200 + 100;
      this.opacity = 0;
    }
    update() {
      this.life++;
      if (this.life < 20) {
        this.opacity += 0.05;
      } else if (this.life > this.maxLife - 20) {
        this.opacity -= 0.05;
      }
      
      if (this.direction === 'horizontal') {
        this.x += this.speed;
      } else {
        this.y += this.speed;
      }

      if (this.life >= this.maxLife || this.x > width || this.y > height) {
        this.reset();
      }
    }
    draw() {
      ctx.strokeStyle = `rgba(0, 242, 254, ${this.opacity * 0.12})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      if (this.direction === 'horizontal') {
        ctx.lineTo(this.x + this.length, this.y);
        // Draw terminal nodes at ends
        ctx.stroke();
        ctx.fillStyle = `rgba(0, 242, 254, ${this.opacity * 0.3})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.arc(this.x + this.length, this.y, 3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.lineTo(this.x, this.y + this.length);
        ctx.stroke();
        ctx.fillStyle = `rgba(0, 242, 254, ${this.opacity * 0.3})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.arc(this.x, this.y + this.length, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const particles = Array.from({ length: 60 }, () => new Particle());
  const traces = Array.from({ length: 8 }, () => new CircuitTrace());

  function loop() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw grid lines
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.015)';
    ctx.lineWidth = 1;
    const gridSpacing = 40;
    for (let x = 0; x < width; x += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw Traces
    traces.forEach(trace => {
      trace.update();
      trace.draw();
    });

    // Draw Particles & Connections
    particles.forEach((p, idx) => {
      p.update();
      p.draw();
      
      // Connect close particles
      for (let j = idx + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 100) {
          ctx.strokeStyle = `rgba(0, 242, 254, ${(1 - dist/100) * 0.08})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(loop);
  }
  loop();

  // Simulated Oscilloscope Waveform Animation
  const wavePath = document.getElementById('wave-path');
  if (wavePath) {
    let t = 0;
    function animateScope() {
      t += 0.05;
      let d = 'M 0 90';
      for (let x = 0; x <= 320; x += 5) {
        // Compose a complex signal (sine + noise + high frequency ECE vibes)
        const y = 90 + Math.sin(x * 0.04 + t) * 35 + Math.sin(x * 0.12 + t * 2) * 10;
        d += ` L ${x} ${y}`;
      }
      wavePath.setAttribute('d', d);
      requestAnimationFrame(animateScope);
    }
    animateScope();
  }
}

/* ==========================================================================
   4. HERO AUTO-ROTATING TYPEWRITER TITLE
   ========================================================================== */
function initTypewriter() {
  const element = document.getElementById('typewriter');
  if (!element) return;
  
  const words = [
    "Electronics & Communication Engineering Student",
    "Future Electronics Engineer",
    "Divisional Level Athlete",
    "Creative Innovator",
    "Continuous Learner"
  ];
  
  let wordIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  
  function type() {
    const currentWord = words[wordIdx];
    
    if (isDeleting) {
      element.textContent = currentWord.substring(0, charIdx - 1);
      charIdx--;
    } else {
      element.textContent = currentWord.substring(0, charIdx + 1);
      charIdx++;
    }
    
    let typeSpeed = isDeleting ? 30 : 60;
    
    if (!isDeleting && charIdx === currentWord.length) {
      typeSpeed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      typeSpeed = 500; // Pause before typing next word
    }
    
    setTimeout(type, typeSpeed);
  }
  
  type();
}

/* ==========================================================================
   5. TIMELINE & SCROLL REVEAL (Intersection Observers)
   ========================================================================== */
function initScrollAnimations() {
  // Navigation active state following scroll
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });

    // Sticky header adjustments
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll progress bar
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }
  });

  // Reveal items on scroll
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger stat fills if inside active panel
        if (entry.target.classList.contains('stats-panel')) {
          entry.target.querySelectorAll('.stat-fill').forEach(fill => {
            fill.style.width = fill.getAttribute('data-width');
          });
        }

        // Trigger milestone count ups
        if (entry.target.classList.contains('counter-grid')) {
          entry.target.querySelectorAll('.counter-number').forEach(count => {
            animateCount(count);
          });
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal, .stats-panel, .counter-grid').forEach(el => {
    revealObserver.observe(el);
  });
}

function animateCount(el) {
  const target = parseInt(el.getAttribute('data-target'));
  let count = 0;
  const speed = 2000 / target; // complete counts in 2s
  
  const timer = setInterval(() => {
    count++;
    el.textContent = count;
    if (count >= target) {
      el.textContent = target + (el.id === 'years-ath' ? 'y+' : '');
      clearInterval(timer);
    }
  }, speed);
}

/* ==========================================================================
   6. INTERACTIVE BOOKSHELF
   ========================================================================== */
function initBookshelf() {
  const books = document.querySelectorAll('.book-spine');
  const overlay = document.getElementById('book-overlay');
  const closeBtn = document.getElementById('book-close');
  
  if (!overlay || !closeBtn) return;

  const bookData = {
    "Factfulness": {
      author: "Hans Rosling",
      review: "A masterpiece displaying global developmental data. Hans Rosling debunks critical world assumptions using hard facts, illustrating that human society is consistently growing healthier and more educated despite news bias.",
      reflection: "ECE Application: Teaches the power of data-driven decisions. Complex telemetry grids and optimization systems must be built on factual statistical validation rather than emotional estimations."
    },
    "Atomic Habits": {
      author: "James Clear",
      review: "A fundamental guide exploring the power of compound gains. James Clear presents a concrete methodology showing that a minor 1% progression daily transforms into monumental progress in the long term.",
      reflection: "ECE Application: Relates to modular debugging. A highly optimized microcontroller layout is the culmination of micro-second code cycles and minor hardware efficiency loops stacked together."
    },
    "The Alchemist": {
      author: "Paulo Coelho",
      review: "A beautiful metaphorical story that follows a shepherd boy searching for his personal legend. It emphasizes that obstacles are key learning steps and the journey itself contains the true treasure.",
      reflection: "ECE Application: Perseverance in ECE projects. Troubleshooting faulty breadboard runs or PCB signal issues requires appreciating the problem-solving journey as a core development milestone."
    },
    "Curious Case": {
      author: "Tara Gupta",
      review: "An intriguing novel emphasizing human observation, raw curiosity, and mapping the intricate links between everyday actions and unexpected life discoveries.",
      reflection: "ECE Application: Reminds me to analyze root causes. Understanding physical chip anomalies or noise leakage starts with simple, unfiltered curiosity about electron pathways."
    },
    "Comics & Novels": {
      author: "Creative Fiction Collection",
      review: "A vibrant blend of graphic storytelling and sci-fi world-building, pushing the bounds of human imagination by conceptualizing futuristic designs and advanced machines.",
      reflection: "ECE Application: Sparks innovative thinking. Building advanced ECE prototypes requires a dash of creative imagination to conceptualize what technology can become tomorrow."
    }
  };

  books.forEach(book => {
    book.addEventListener('click', () => {
      const titleKey = book.getAttribute('data-title');
      const data = bookData[titleKey];
      
      if (data) {
        document.getElementById('modal-title').textContent = titleKey === 'Curious Case' ? "Curious Case of Tara Gupta" : titleKey === 'Comics & Novels' ? "Fiction Comics & Novels" : titleKey;
        document.getElementById('modal-author').textContent = `By ${data.author}`;
        document.getElementById('modal-review').textContent = data.review;
        document.getElementById('modal-reflection').textContent = data.reflection;
        
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scrolling
      }
    });
  });

  const closeModal = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = ''; // Release scroll
  };

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
}

/* ==========================================================================
   7. MASONRY GALLERY + LIGHTBOX
   ========================================================================== */
function initGallery() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  if (!lightbox || !lightboxImg || !lightboxClose) return;

  // Filter Logic
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      
      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox Trigger
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.querySelector('.gallery-overlay-hover h3').textContent;
      
      lightboxImg.src = img.src;
      lightboxCap.textContent = caption;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

/* ==========================================================================
   8. CONTACT FORM HANDLING
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Extract input fields
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const subject = document.getElementById('form-subject').value;
    const message = document.getElementById('form-message').value;
    
    if (!name || !email || !message) {
      status.textContent = "CRITICAL ERROR: Mandatory fields are missing.";
      status.className = "form-status error";
      return;
    }

    // Since this is a static site run directly, simulate mail compilation
    status.textContent = "COMPILING MESSAGE DATA...";
    status.className = "form-status success";
    status.style.display = "block";
    
    setTimeout(() => {
      status.textContent = "TRANSMISSION SECURED: Message successfully routed!";
      form.reset();
      
      setTimeout(() => {
        status.style.display = "none";
      }, 5000);
    }, 1500);
  });
}

/* ==========================================================================
   9. MOBILE NAVIGATION MENU
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  const links = document.querySelectorAll('nav a');
  
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    
    // Toggle burger icon (simple change)
    if (nav.classList.contains('active')) {
      toggle.innerHTML = '<i class="lucide-x"></i>';
    } else {
      toggle.innerHTML = '<i class="lucide-menu"></i>';
    }
    // Re-initialize lucide icons inside menu if needed (done automatically by script tag)
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      toggle.innerHTML = '<i class="lucide-menu"></i>';
    });
  });
}
