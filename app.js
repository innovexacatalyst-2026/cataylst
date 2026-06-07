// ==========================================================================
// INTERACTIVE PARTICLES SYSTEM (Neural Network Effect)
// ==========================================================================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
let mouse = {
  x: null,
  y: null,
  radius: 120 // Interaction radius
};

// Set canvas dimensions
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
}

window.addEventListener('resize', resizeCanvas);

// Track mouse position
window.addEventListener('mousemove', (event) => {
  mouse.x = event.x;
  mouse.y = event.y;
});

// Clear mouse position when it leaves the window
window.addEventListener('mouseout', () => {
  mouse.x = null;
  mouse.y = null;
});

// Particle Class definition
class Particle {
  constructor(x, y, directionX, directionY, size, color) {
    this.x = x;
    this.y = y;
    this.directionX = directionX;
    this.directionY = directionY;
    this.size = size;
    this.color = color;
  }

  // Draw particle
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
    ctx.fillStyle = this.color;
    ctx.fill();
  }

  // Update position and check mouse interactions
  update() {
    // Keep within canvas boundaries
    if (this.x > canvas.width || this.x < 0) {
      this.directionX = -this.directionX;
    }
    if (this.y > canvas.height || this.y < 0) {
      this.directionY = -this.directionY;
    }

    // Check mouse proximity
    if (mouse.x !== null && mouse.y !== null) {
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < mouse.radius + this.size) {
        // Subtle magnetic pull toward mouse
        const force = (mouse.radius - distance) / mouse.radius;
        this.x -= dx * force * 0.03;
        this.y -= dy * force * 0.03;
      }
    }

    // Move particle
    this.x += this.directionX;
    this.y += this.directionY;

    this.draw();
  }
}

// Initialize particles array
function initParticles() {
  particlesArray = [];
  // Calculate particle density based on screen resolution
  let numberOfParticles = Math.min((canvas.width * canvas.height) / 9000, 120);
  
  for (let i = 0; i < numberOfParticles; i++) {
    let size = (Math.random() * 2) + 1;
    let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
    let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
    
    // Slow drifting speed
    let directionX = (Math.random() * 0.4) - 0.2;
    let directionY = (Math.random() * 0.4) - 0.2;
    
    // Gradient of tech colors
    let color = i % 2 === 0 ? 'rgba(0, 242, 254, 0.4)' : 'rgba(127, 0, 255, 0.4)';
    
    particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
  }
}

// Draw connection lines between nearby particles
function connectParticles() {
  let opacityValue = 1;
  const maxDistance = 140; // Max distance to draw a line
  
  for (let a = 0; a < particlesArray.length; a++) {
    for (let b = a; b < particlesArray.length; b++) {
      let dx = particlesArray[a].x - particlesArray[b].x;
      let dy = particlesArray[a].y - particlesArray[b].y;
      let distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < maxDistance) {
        opacityValue = 1 - (distance / maxDistance);
        
        // Connect points with a subtle gradient color representation
        ctx.strokeStyle = `rgba(0, 242, 254, ${opacityValue * 0.15})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
        ctx.stroke();
      }
    }
  }
}

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, innerWidth, innerHeight);

  // Background clear gradient
  let gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, '#040714');
  gradient.addColorStop(1, '#0a0f26');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
  }
  connectParticles();
}

// Start Particle background
resizeCanvas();
animate();


// ==========================================================================
// SCROLL-TRIGGERED REVEAL ANIMATIONS (Intersection Observer)
// ==========================================================================
const scrollElements = document.querySelectorAll('.reveal-on-scroll');

const elementInView = (el, dividend = 1) => {
  const elementTop = el.getBoundingClientRect().top;
  return (
    elementTop <=
    (window.innerHeight || document.documentElement.clientHeight) / dividend
  );
};

const displayScrollElement = (element) => {
  element.classList.add('revealed');
};

const hideScrollElement = (element) => {
  element.classList.remove('revealed');
};

const handleScrollAnimation = () => {
  scrollElements.forEach((el) => {
    if (elementInView(el, 1.15)) {
      displayScrollElement(el);
    }
  });
};

// Use Intersection Observer for highly optimized animations
if ('IntersectionObserver' in window) {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once revealed to maintain state
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  scrollElements.forEach(el => {
    observer.observe(el);
  });
} else {
  // Fallback for older browsers
  window.addEventListener('scroll', () => { 
    handleScrollAnimation();
  });
  // Initial run
  handleScrollAnimation();
}


// ==========================================================================
// INTERACTIVE MODAL & REDIRECT SYSTEM
// ==========================================================================
const modal = document.getElementById('options-modal');
const modalWrapper = document.querySelector('.modal-wrapper');
const openModalButtons = document.querySelectorAll('.trigger-modal');
const closeModalButton = document.getElementById('close-modal');
const mlDsOptionButton = document.getElementById('ml-ds-intern-option');
const fullStackOptionButton = document.getElementById('full-stack-intern-option');
const mobileAppOptionButton = document.getElementById('mobile-app-intern-option');

const ML_DS_REDIRECT_URL = "https://docs.google.com/forms/d/1-FY825f-qhcLml7phm48E6XKqDWFA6-w0LVvUhqJH3c/alreadyresponded?edit_requested=true";
const FULL_STACK_REDIRECT_URL = "https://docs.google.com/forms/d/173defIlTR2-1zOfQWlXsmgt-cRZSSxCiFEeODGggeDs/viewform?edit_requested=true#settings";
const MOBILE_APP_REDIRECT_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdf7wDT5wfYSqUDxWQipehWdQKU5ioOfFrY4_7JdDDFdJGEIA/viewform";

// Open Modal logic
function openModal() {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // prevent scrolling background
}

// Close Modal logic
function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = ''; // restore scrolling
}

// Bind open modal events (including new ones added dynamically)
openModalButtons.forEach(button => {
  button.addEventListener('click', openModal);
});

// Bind close modal events
closeModalButton.addEventListener('click', closeModal);

// Close on clicking overlay background
modal.addEventListener('click', (event) => {
  if (!modalWrapper.contains(event.target)) {
    closeModal();
  }
});

// Close modal with Escape key
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});

// Interactive redirection choice for ML & DS
if (mlDsOptionButton) {
  mlDsOptionButton.addEventListener('click', () => {
    // Add a nice visual flash/click animation before redirecting
    mlDsOptionButton.style.transform = 'scale(0.98)';
    mlDsOptionButton.style.borderColor = '#00f2fe';
    mlDsOptionButton.style.boxShadow = '0 0 30px rgba(0, 242, 254, 0.4)';
    
    setTimeout(() => {
      window.location.href = ML_DS_REDIRECT_URL;
    }, 250);
  });
}

// Interactive redirection choice for Full Stack
if (fullStackOptionButton) {
  fullStackOptionButton.addEventListener('click', () => {
    // Add a nice visual flash/click animation before redirecting
    fullStackOptionButton.style.transform = 'scale(0.98)';
    fullStackOptionButton.style.borderColor = '#00f2fe';
    fullStackOptionButton.style.boxShadow = '0 0 30px rgba(0, 242, 254, 0.4)';
    
    setTimeout(() => {
      window.location.href = FULL_STACK_REDIRECT_URL;
    }, 250);
  });
}

// Interactive redirection choice for Mobile App Development
if (mobileAppOptionButton) {
  mobileAppOptionButton.addEventListener('click', () => {
    // Add a nice visual flash/click animation before redirecting
    mobileAppOptionButton.style.transform = 'scale(0.98)';
    mobileAppOptionButton.style.borderColor = '#00f2fe';
    mobileAppOptionButton.style.boxShadow = '0 0 30px rgba(0, 242, 254, 0.4)';
    
    setTimeout(() => {
      window.location.href = MOBILE_APP_REDIRECT_URL;
    }, 250);
  });
}

// ==========================================================================
// WORK ACCESS DROPDOWN INTERACTION
// ==========================================================================
const dropdownToggle = document.querySelector('.dropdown-toggle');
if (dropdownToggle) {
  dropdownToggle.addEventListener('click', (e) => {
    // Enable toggle interaction on touch screens or small devices
    if (window.innerWidth <= 768 || ('ontouchstart' in window)) {
      e.preventDefault();
      e.stopPropagation();
      const parent = dropdownToggle.parentElement;
      parent.classList.toggle('active');
    }
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    const parent = dropdownToggle.parentElement;
    if (parent && !parent.contains(e.target)) {
      parent.classList.remove('active');
    }
  });
}

