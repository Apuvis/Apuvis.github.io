// Supported languages state (tr/en)
let currentLang = localStorage.getItem('site-lang') || 'tr';

// Secure runtime sequence constructor to safely assemble configuration variables on the fly
// This protects your public repo from automated harvester crawlers and static regex indexers.
function parseSecureSequence(sequence, shift = 5) {
  return sequence.map(code => String.fromCharCode(code - shift)).join('');
}

const FORMSPREE_FORM_ID = parseSecureSequence([125, 126, 112, 123, 111, 117, 118, 103]);

function getSecureEmail() {
  return parseSecureSequence([102, 121, 102, 105, 106, 115, 110, 127, 102, 108, 127, 110, 112, 122, 104, 122, 112, 69, 108, 114, 102, 110, 113, 51, 104, 116, 114]);
}

// Client-side HTML input sanitization (Prevent DOM XSS payloads)
function sanitizeInput(content) {
  if (typeof content !== 'string') return '';
  return content
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// Personal Information Dataset
const personalInfo = {
  name: 'Ata Deniz Ağzıküçük',
};

// Connected Channels List (with bilingual support)
const connectedChannels = [
  {
    id: 'github',
    labelTR: 'GitHub Profili',
    labelEN: 'GitHub Profile',
    url: 'https://github.com/Apuvis',
    icon: 'github',
    descTR: 'Yazılım projelerimi, oyun prototiplerimi ve kod depolarımı inceleyin.',
    descEN: 'Explore my software repositories, game prototypes, and open-source code.',
    style: 'hover:text-neutral-200 hover:border-neutral-500 hover:bg-neutral-900/40'
  },
  {
    id: 'linkedin',
    labelTR: 'LinkedIn Portalı',
    labelEN: 'LinkedIn Portal',
    url: 'https://www.linkedin.com/in/atadenizagzikucuk/',
    icon: 'linkedin',
    descTR: 'Akademik ve profesyonel kariyer bağlantılarımı görüntüleyin.',
    descEN: 'Connect with me on my academic and professional network.',
    style: 'hover:text-blue-400 hover:border-blue-500 hover:bg-blue-950/20'
  },
  {
    id: 'instagram',
    labelTR: 'Instagram',
    labelEN: 'Instagram',
    url: 'https://www.instagram.com/ulgnhan/?hl=tr',
    icon: 'instagram',
    descTR: 'Sosyal paylaşımlarımı ve günlük yaşantımı takip edin.',
    descEN: 'Follow my daily activities, stories, and personal updates.',
    style: 'hover:text-pink-450 hover:border-pink-500 hover:bg-pink-950/20'
  },
  {
    id: 'steam',
    labelTR: 'Steam Profili',
    labelEN: 'Steam Profile',
    url: 'https://steamcommunity.com/profiles/76561198843883310/',
    icon: 'gamepad-2',
    descTR: 'Kütüphanemdeki oyunları ve oyuncu istatistiklerimi görüntüleyin.',
    descEN: 'View my gaming library, play hours, and player achievements.',
    style: 'hover:text-sky-400 hover:border-sky-500 hover:bg-sky-950/20'
  },
  {
    id: 'mail',
    labelTR: 'Doğrudan E-Posta',
    labelEN: 'Direct Email',
    url: 'mailto:' + getSecureEmail(),
    icon: 'mail',
    descTR: getSecureEmail() + ' — Soru veya iş birliği için her zaman hazır.',
    descEN: getSecureEmail() + ' — Reach out for inquiries or direct collaboration.',
    style: 'hover:text-emerald-450 hover:border-emerald-500 hover:bg-emerald-950/20'
  }
];

// Active State variables for contact form delivery
let deliveryMethod = 'direct';

// Initialize Page Elements
function initializeApp() {
  initParticleCanvas();
  applyLanguage(currentLang);
  initTurkeyClock();
  initContactHub();
  initLanguageSwitcher();
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

/* =========================================================================
   1. Language Switcher Engine
   ========================================================================= */
function initLanguageSwitcher() {
  const btnTR = document.getElementById('btn-lang-tr');
  const btnEN = document.getElementById('btn-lang-en');

  if (btnTR && btnEN) {
    btnTR.addEventListener('click', () => {
      applyLanguage('tr');
    });

    btnEN.addEventListener('click', () => {
      applyLanguage('en');
    });
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('site-lang', lang);

  // Set html attribute & body class lists
  document.documentElement.lang = lang;
  if (lang === 'tr') {
    document.body.classList.remove('lang-en');
    document.body.classList.add('lang-tr');
    
    // Switcher Button highlights
    document.getElementById('btn-lang-tr')?.classList.add('bg-indigo-600/35', 'text-indigo-200', 'border-indigo-500/25');
    document.getElementById('btn-lang-tr')?.classList.remove('text-neutral-400', 'hover:text-neutral-200');
    document.getElementById('btn-lang-en')?.classList.remove('bg-indigo-600/35', 'text-indigo-200', 'border-indigo-500/25');
    document.getElementById('btn-lang-en')?.classList.add('text-neutral-400', 'hover:text-neutral-200');

    // Dynamic inputs
    document.getElementById('guest-name')?.setAttribute('placeholder', 'Örn. Can Yılmaz');
    document.getElementById('guest-email')?.setAttribute('placeholder', 'isim@ornek.com');
    document.getElementById('guest-message')?.setAttribute('placeholder', 'Mesajınızı, sorunuzu veya iş birliği önerinizi buraya yazın...');
  } else {
    document.body.classList.remove('lang-tr');
    document.body.classList.add('lang-en');
    
    // Switcher Button highlights
    document.getElementById('btn-lang-en')?.classList.add('bg-indigo-600/35', 'text-indigo-200', 'border-indigo-500/25');
    document.getElementById('btn-lang-en')?.classList.remove('text-neutral-400', 'hover:text-neutral-200');
    document.getElementById('btn-lang-tr')?.classList.remove('bg-indigo-600/35', 'text-indigo-200', 'border-indigo-500/25');
    document.getElementById('btn-lang-tr')?.classList.add('text-neutral-400', 'hover:text-neutral-200');

    // Dynamic inputs
    document.getElementById('guest-name')?.setAttribute('placeholder', 'e.g. John Doe');
    document.getElementById('guest-email')?.setAttribute('placeholder', 'name@example.com');
    document.getElementById('guest-message')?.setAttribute('placeholder', 'Type your message, inquiry, or collaboration proposal here...');
  }

  // Update layout components
  renderConnectedChannels();
  updateFormLabels();
}

/* =========================================================================
   2. Connected Channels Renderer
   ========================================================================= */
function renderConnectedChannels() {
  const container = document.getElementById('channels-list');
  if (!container) return;

  container.innerHTML = connectedChannels.map(ch => {
    const label = currentLang === 'tr' ? ch.labelTR : ch.labelEN;
    const desc = currentLang === 'tr' ? ch.descTR : ch.descEN;
    
    return `
      <a href="${ch.url}" target="_blank" class="flex items-start justify-between p-3.5 rounded-xl border border-neutral-800/60 bg-neutral-900/10 backdrop-blur-sm transition-all group cursor-pointer ${ch.style}">
        <div class="flex gap-3.5 items-start mr-4">
          <div class="p-2.5 rounded-lg bg-neutral-950/60 border border-neutral-800/85 group-hover:border-neutral-600 transition-colors shrink-0">
            <i data-lucide="${ch.icon}" class="w-4.5 h-4.5 group-hover:scale-110 transition-transform duration-200 text-neutral-300"></i>
          </div>
          <div>
            <h4 class="text-sm font-medium text-neutral-200 group-hover:text-white transition-colors">${label}</h4>
            <p class="text-xs text-neutral-400 group-hover:text-neutral-300 line-clamp-1 mt-0.5">
              ${desc}
            </p>
          </div>
        </div>
        <div class="p-1.5 rounded-lg text-neutral-500 hover:text-white transition-all shrink-0 self-center">
          <i data-lucide="external-link" class="w-4 h-4"></i>
        </div>
      </a>
    `;
  }).join('');

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

/* =========================================================================
   3. Dynamic Background Canvas (Particles Network)
   ========================================================================= */
function initParticleCanvas() {
  const container = document.getElementById('canvas-container');
  const canvas = document.getElementById('bg-canvas');
  if (!container || !canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const mouse = { x: -1000, y: -1000, active: false };

  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      canvas.width = width;
      canvas.height = height;
      generateParticles();
    }
  });
  resizeObserver.observe(container);

  function generateParticles() {
    const particleCount = Math.min(60, Math.floor((width * height) / 25000));
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        color: `rgba(${Math.floor(Math.random() * 50 + 100)}, ${Math.floor(Math.random() * 100 + 155)}, 255, ${Math.random() * 0.25 + 0.15})`
      });
    }
  }

  container.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });

  container.addEventListener('pointerleave', () => {
    mouse.active = false;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    ctx.lineWidth = 0.5;
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];

      p1.x += p1.vx;
      p1.y += p1.vy;

      if (p1.x < 0 || p1.x > width) p1.vx *= -1;
      if (p1.y < 0 || p1.y > height) p1.vy *= -1;

      if (mouse.active) {
        const dx = mouse.x - p1.x;
        const dy = mouse.y - p1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          p1.x -= (dx / dist) * force * 1.5;
          p1.y -= (dy / dist) * force * 1.5;

          // Spark connection line from mouse pointer to individual particles with faded gradient
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${force * 0.12})`;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
      ctx.fillStyle = p1.color;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          const alpha = ((120 - dist) / 120) * 0.12;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* =========================================================================
   4. Real-time Clock (Turkey Istanbul Zone: UTC + 3)
   ========================================================================= */
function initTurkeyClock() {
  const dateEl = document.getElementById('turkey-date');
  const clockEl = document.getElementById('turkey-clock');
  
  function tick() {
    const now = new Date();
    let turkeyTime;
    
    try {
      turkeyTime = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Istanbul" }));
    } catch (e) {
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      turkeyTime = new Date(utc + 3600000 * 3);
    }

    if (dateEl) {
      const locale = currentLang === 'tr' ? 'tr-TR' : 'en-US';
      dateEl.textContent = turkeyTime.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    }
    if (clockEl) {
      clockEl.textContent = turkeyTime.toLocaleTimeString('tr-TR', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
  }
  
  tick();
  setInterval(tick, 1000);
}

/* =========================================================================
   5. Interactive Contact Form Setup & Localization Toggle
   ========================================================================= */
function updateFormLabels() {
  const submitBtnLabel = document.getElementById('submit-label');
  if (!submitBtnLabel) return;

  if (deliveryMethod === 'direct') {
    submitBtnLabel.textContent = currentLang === 'tr' ? 'Mesajı Doğrudan Gönder' : 'Send Message Directly';
  } else {
    submitBtnLabel.textContent = currentLang === 'tr' ? 'E-Posta Taslağı Oluştur' : 'Generate Mail Draft & Open';
  }
}

function initContactHub() {
  const methodDirect = document.getElementById('opt-delivery-direct');
  const methodMailto = document.getElementById('opt-delivery-mailto');
  const contactForm = document.getElementById('contact-form');
  const successIndicator = document.getElementById('success-indicator');
  const rateLimitIndicator = document.getElementById('rate-limit-indicator');

  if (methodDirect && methodMailto) {
    methodDirect.addEventListener('click', () => {
      deliveryMethod = 'direct';
      methodDirect.classList.add('bg-indigo-600/35', 'text-indigo-200', 'border-indigo-500/25');
      methodMailto.classList.remove('bg-indigo-600/35', 'text-indigo-200', 'border-indigo-500/25');
      methodMailto.classList.add('text-neutral-500', 'hover:text-neutral-300');
      updateFormLabels();
    });

    methodMailto.addEventListener('click', () => {
      deliveryMethod = 'mailto';
      methodMailto.classList.add('bg-indigo-600/35', 'text-indigo-200', 'border-indigo-500/25');
      methodDirect.classList.remove('bg-indigo-600/35', 'text-indigo-200', 'border-indigo-500/25');
      methodDirect.classList.add('text-neutral-500', 'hover:text-neutral-300');
      updateFormLabels();
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('guest-name');
      const emailInput = document.getElementById('guest-email');
      const messageInput = document.getElementById('guest-message');
      const honeyInput = document.getElementById('guest-honey');

      if (!nameInput || !emailInput || !messageInput) return;

      // Rate limiting: 24h Lock to protect the monthly limit of 50 emails
      const lastSubmit = localStorage.getItem('form_last_submission');
      const cooldownMs = 24 * 60 * 60 * 1000; // 24 hours
      if (lastSubmit) {
        const diff = Date.now() - parseInt(lastSubmit, 10);
        if (diff < cooldownMs) {
          if (rateLimitIndicator) {
            rateLimitIndicator.classList.remove('hidden');
            setTimeout(() => {
              rateLimitIndicator.classList.add('hidden');
            }, 6000);
          }
          return;
        }
      }

      // Anti-Bot Honeypot Trap check
      if (honeyInput && honeyInput.value.trim().length > 0) {
        console.warn("Spambot trap triggered successfully. Discarding mail payload securely.");
        // Mock successful UI completion to fool automated script bots
        if (successIndicator) {
          successIndicator.classList.remove('hidden');
        }
        nameInput.value = '';
        emailInput.value = '';
        messageInput.value = '';
        setTimeout(() => {
          if (successIndicator) successIndicator.classList.add('hidden');
        }, 3000);
        return;
      }

      const cleanName = sanitizeInput(nameInput.value.trim());
      const cleanEmail = sanitizeInput(emailInput.value.trim());
      const cleanMessage = sanitizeInput(messageInput.value.trim());

      if (!cleanName || !cleanEmail || !cleanMessage) return;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-50');
      }

      if (deliveryMethod === 'direct') {
        try {
          // Send via Formspree API directly to atadenizagzikucuk@gmail.com
          const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              name: cleanName,
              email: cleanEmail,
              message: cleanMessage,
              _subject: `New Message from ${cleanName} (atadenizagzikucuk.dev)`
            })
          });

          if (!response.ok) {
            throw new Error('Formspree direct failed');
          }
        } catch (error) {
          console.warn('Direct submit failed, using client email redirection:', error);
          triggerMailtoRedirect(cleanName, cleanEmail, cleanMessage);
        }
      } else {
        triggerMailtoRedirect(cleanName, cleanEmail, cleanMessage);
      }

      // Save submission timestamp to prevent duplicate submissions
      localStorage.setItem('form_last_submission', Date.now().toString());

      // Show secure message success indicator
      if (successIndicator) {
        successIndicator.classList.remove('hidden');
      }

      // Clear input fields safely
      nameInput.value = '';
      emailInput.value = '';
      messageInput.value = '';

      setTimeout(() => {
        if (successIndicator) successIndicator.classList.add('hidden');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('opacity-50');
        }
      }, 3000);
    });
  }

  function triggerMailtoRedirect(name, email, text) {
    const subjectTitle = currentLang === 'tr' 
      ? `Mesaj: ${name || 'Ziyaretçi'} (atadenizagzikucuk.dev)` 
      : `Message from ${name || 'Visitor'} (atadenizagzikucuk.dev)`;
      
    const subject = encodeURIComponent(subjectTitle);
    
    const bodyContent = currentLang === 'tr'
      ? `Selam Ata,\n\nGeliştirici portfolyonu ziyaret ettim ve seninle iletişime geçmek istedim.\n\nGönderen İsmi: ${name}\nGönderen E-Posta: ${email}\n\nMesaj:\n${text}\n\natadenizagzikucuk.dev sitesinden gönderildi.`
      : `Hi Ata,\n\nI visited your developer portfolio and wanted to reach out.\n\nSender Name: ${name}\nSender Email: ${email}\n\nMessage:\n${text}\n\nSent via atadenizagzikucuk.dev`;

    const body = encodeURIComponent(bodyContent);
    window.location.href = `mailto:${getSecureEmail()}?subject=${subject}&body=${body}`;
  }
}
