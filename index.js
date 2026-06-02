/* ==========================================================================
   PORTFOLIO SCRIPTS - SHRUTI JAIN
   ========================================================================== */

// Default Resume Content (Formatted HTML turned into a Data URL for instant functional downloads)
const defaultResumeHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Shruti Jain - Resume</title>
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #2d3748; line-height: 1.6; max-width: 800px; margin: 0 auto; background: #f7fafc; }
    .sheet { background: white; padding: 40px; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); border: 1px solid #e2e8f0; }
    h1 { color: #6b46c1; font-size: 2.25rem; margin-bottom: 0.25rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.5rem; }
    .title-sub { font-style: italic; color: #4a5568; font-weight: 500; font-size: 1.1rem; margin-bottom: 1.5rem; }
    .contact-info { font-size: 0.9rem; color: #718096; margin-bottom: 1.5rem; }
    h2 { color: #319795; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.25rem; margin-top: 1.5rem; font-size: 1.25rem; text-transform: uppercase; letter-spacing: 0.5px; }
    ul { padding-left: 1.25rem; margin-bottom: 1rem; }
    li { margin-bottom: 0.5rem; color: #4a5568; }
    .date { float: right; font-size: 0.9rem; font-weight: bold; color: #718096; }
    .details { font-weight: 600; color: #2d3748; }
  </style>
</head>
<body>
  <div class="sheet">
    <h1>Shruti Jain</h1>
    <div class="title-sub">Frontend Developer (React.js) | MERN Stack Developer | Graphic Designer</div>
    <div class="contact-info">
      Email: shrutijain@example.com | Bhopal, MP, India <br>
      GitHub: github.com/shrutijain | LinkedIn: linkedin.com/in/shrutijain
    </div>
    
    <h2>Education</h2>
    <div>
      <span class="date">CGPA: 8.50 / 10.00</span>
      <span class="details">BTech in Computer Science & Engineering</span> <br>
      LNCT Bhopal Student
    </div>
    
    <h2>Skills</h2>
    <ul>
      <li><strong>Frontend:</strong> HTML5, CSS3, JavaScript (ES6+), React.js</li>
      <li><strong>Backend:</strong> Node.js, Express.js, REST APIs</li>
      <li><strong>Database:</strong> MongoDB</li>
      <li><strong>Programming:</strong> Java, Data Structures & Algorithms (DSA)</li>
    </ul>
    
    <h2>Work Experience</h2>
    <div>
      <span class="date">Virtual Internship</span>
      <span class="details">Cyber Security Virtual Internship - Cisco</span>
      <ul>
        <li>Simulated complex network environments using Cisco Packet Tracer to analyse real-world networking scenarios.</li>
        <li>Configured and optimised routing and switching protocols (e.g., VLANs, static routing) for efficient data flow.</li>
        <li>Implemented network security practices, including basic threat mitigation and secure configurations.</li>
      </ul>
    </div>
    
    <h2>Achievements</h2>
    <ul>
      <li><strong>Smart India Hackathon 2025:</strong> Runner-up (Grand Finale) - Developed and optimized backend modules for collaborative public service solutions.</li>
      <li><strong>Oracle Cloud Infrastructure:</strong> AI Foundations Certification.</li>
    </ul>

    <h2>Volunteering</h2>
    <div>
      <span class="date">06/2025 – Present</span>
      <span class="details">Volunteer & Graphic Designer - Raahat Club, LNCT Bhopal</span>
      <ul>
        <li>Designed engaging creatives and posters for social media campaigns, improving event visibility.</li>
        <li>Conducted teaching sessions for underprivileged children, improving community academic outreach.</li>
      </ul>
    </div>
  </div>
</body>
</html>`;

const defaultResumeDataUrl = `data:text/html;charset=utf-8,${encodeURIComponent(defaultResumeHTML)}`;

/* ==========================================================================
   INITIALIZATION & ACTIONS
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
  // 1. Trigger profile morphing flip animation
  setTimeout(() => {
    const card = document.getElementById('profileCardInner');
    if (card) {
      card.classList.add('loaded'); // Match mockup CSS class
    }
  }, 250);

  // 2. Start typewriter effect
  startTypewriter();

  // 3. Initialize resume state
  initResume();

  // 5. Initialize mobile navigation menu handlers
  initMobileNav();

  // 6. Handle fallbacks (Dialog backdrops & command invokers)
  initDialogFallbacks();

  // 7. Scroll driven reveal fallback (Firefox compatibility)
  initScrollRevealFallback();

  // 8. Contact form handler
  initContactForm();
});

/* ==========================================================================
   TYPEWRITER ANIMATOR
   ========================================================================== */
function startTypewriter() {
  const el = document.getElementById('typewriterText');
  if (!el) return;

  const roles = ["Fullstack Developer", "MERN Stack Developer", "Graphic Designer"];
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function tick() {
    const current = roles[roleIdx];
    
    if (isDeleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }

    let speed = isDeleting ? 35 : 75; // Fast deletion, steady type

    if (!isDeleting && charIdx === current.length) {
      speed = 1800; // Pause at end of role
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 400; // Pause before typing next role
    }

    setTimeout(tick, speed);
  }

  tick();
}



/* ==========================================================================
   RESUME MANAGER
   ========================================================================== */
function initResume() {
  const configForm = document.getElementById('resumeConfigForm');
  const configDialog = document.getElementById('resumeManagerDialog');
  
  updateResumeBtn();

  if (configForm) {
    configForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const urlInput = document.getElementById('resumeUrl');
      const fileInput = document.getElementById('resumeFile');
      
      const customUrl = urlInput ? urlInput.value.trim() : '';
      const files = fileInput ? fileInput.files : [];
      
      if (files.length > 0) {
        // 1. File Upload Processing
        const file = files[0];
        if (file.size > 2 * 1024 * 1024) {
          showToast('File is too large (max 2MB)', 'error');
          return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
          const base64Url = e.target.result;
          localStorage.setItem('resume-data-url', base64Url);
          localStorage.removeItem('resume-link');
          localStorage.setItem('resume-filename', file.name);
          updateResumeBtn();
          showToast('Resume file saved successfully!', 'success');
          if (configDialog) configDialog.close();
          configForm.reset();
        };
        reader.readAsDataURL(file);
        
      } else if (customUrl !== '') {
        // 2. Link URL Processing
        try {
          new URL(customUrl); // Validate format
          localStorage.setItem('resume-link', customUrl);
          localStorage.removeItem('resume-data-url');
          localStorage.removeItem('resume-filename');
          updateResumeBtn();
          showToast('Resume link saved successfully!', 'success');
          if (configDialog) configDialog.close();
          configForm.reset();
        } catch (_) {
          showToast('Please enter a valid HTTP/HTTPS URL', 'error');
        }
      } else {
        showToast('Please fill out a link or upload a file.', 'error');
      }
    });
  }
}

function updateResumeBtn() {
  const downloadBtn = document.getElementById('downloadResumeBtn');
  const headerBtn = document.getElementById('headerResumeBtn');

  const storedDataUrl = localStorage.getItem('resume-data-url');
  const storedLink = localStorage.getItem('resume-link');
  const storedFilename = localStorage.getItem('resume-filename') || 'Shruti_Jain_Resume.pdf';

  const updateAttr = (btn) => {
    if (!btn) return;
    if (storedDataUrl) {
      btn.setAttribute('href', storedDataUrl);
      btn.setAttribute('download', storedFilename);
      btn.removeAttribute('target');
    } else if (storedLink) {
      btn.setAttribute('href', storedLink);
      btn.removeAttribute('download');
      btn.setAttribute('target', '_blank');
    } else {
      // Falls back to customized inline mock resume
      btn.setAttribute('href', defaultResumeDataUrl);
      btn.setAttribute('download', 'Shruti_Jain_Resume.html');
      btn.removeAttribute('target');
    }
  };

  updateAttr(downloadBtn);
  updateAttr(headerBtn);
}

/* ==========================================================================
   MOBILE NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById('mobileMenuToggle');
  const menu = document.getElementById('navMenu');
  
  if (!toggle || !menu) return;

  // Toggle Click
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle.classList.toggle('open');
    menu.classList.toggle('open');
  });

  // Close Menu on Link Clicks
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      menu.classList.remove('open');
    });
  });

  // Click outside closes mobile nav menu
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      toggle.classList.remove('open');
      menu.classList.remove('open');
    }
  });
}

/* ==========================================================================
   DIALOG MODALS BACKDROP & INVOKER FALLBACKS
   ========================================================================== */
function initDialogFallbacks() {
  // 1. Invoker commands polyfill for older browsers
  const supportsInvokers = 'commandForElement' in HTMLButtonElement.prototype;
  if (!supportsInvokers) {
    document.addEventListener('click', (event) => {
      const button = event.target.closest('button[commandfor]');
      if (!button) return;

      const targetId = button.getAttribute('commandfor');
      const command = button.getAttribute('command');
      const target = document.getElementById(targetId);

      if (target && command) {
        if (target.tagName.toLowerCase() === 'dialog') {
          if (command === 'show-modal') {
            target.showModal();
          } else if (command === 'close') {
            target.close();
          }
        }
      }
    });
  }

  // 2. Light dismiss click fallback (closes modal when clicking backdrop area)
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('click', (event) => {
      // If client clicks target container itself, check coordinates
      if (event.target !== dialog) return;

      const rect = dialog.getBoundingClientRect();
      const clickInside = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );

      if (!clickInside) {
        dialog.close();
      }
    });
  });
}

/* ==========================================================================
   SCROLL REVEAL TIMELINE FALLBACK
   ========================================================================== */
function initScrollRevealFallback() {
  const supportsScrollTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  
  if (!supportsScrollTimeline) {
    // Apply fallback styles class to body
    document.body.classList.add('no-scroll-timeline');

    // Create observer checking intersections
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px"
    });

    document.querySelectorAll('.scroll-reveal').forEach(el => {
      observer.observe(el);
    });
  }
}

/* ==========================================================================
   CONTACT FORM SUBMISSION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('formName');
    const email = document.getElementById('formEmail');
    const message = document.getElementById('formMessage');
    
    let isValid = true;

    if (!name.value.trim()) {
      showFieldError(name);
      isValid = false;
    } else {
      clearFieldError(name);
    }

    if (!email.value.trim() || !validateEmail(email.value)) {
      showFieldError(email);
      isValid = false;
    } else {
      clearFieldError(email);
    }

    if (!message.value.trim()) {
      showFieldError(message);
      isValid = false;
    } else {
      clearFieldError(message);
    }

    if (isValid) {
      // Mock submit action
      const data = {
        name: name.value.trim(),
        email: email.value.trim(),
        message: message.value.trim(),
        date: new Date().toISOString()
      };
      
      const submissions = JSON.parse(localStorage.getItem('contact-submissions') || '[]');
      submissions.push(data);
      localStorage.setItem('contact-submissions', JSON.stringify(submissions));

      showToast('Thank you! Your message was sent successfully.', 'success');
      form.reset();
    } else {
      showToast('Please fill out all fields correctly.', 'error');
    }
  });
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

function showFieldError(inputEl) {
  inputEl.classList.add('invalid');
  const parent = inputEl.parentElement;
  if (parent) {
    const err = parent.querySelector('.error-msg');
    if (err) err.style.display = 'block';
  }
}

function clearFieldError(inputEl) {
  inputEl.classList.remove('invalid');
  const parent = inputEl.parentElement;
  if (parent) {
    const err = parent.querySelector('.error-msg');
    if (err) err.style.display = 'none';
  }
}

/* ==========================================================================
   TOAST NOTIFICATIONS
   ========================================================================== */
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let iconSvg = '';
  if (type === 'success') {
    iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
               </svg>`;
  } else {
    iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
               </svg>`;
  }

  toast.innerHTML = `
    ${iconSvg}
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 4000);
}
