// FatShe™ - Main JavaScript (English Edition)

// ============================================================
// Mobile Navigation
// ============================================================
function initMobileNav() {
  const toggle = document.getElementById('mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (!toggle) return;

  let mobileMenu = document.getElementById('mobile-nav-panel');
  if (!mobileMenu) {
    mobileMenu = document.createElement('div');
    mobileMenu.id = 'mobile-nav-panel';
    mobileMenu.style.cssText = `position:fixed;top:4rem;left:0;right:0;background:white;border-bottom:1px solid #e2e8f0;z-index:99;padding:1rem 1.5rem;display:flex;flex-direction:column;gap:0.75rem;transform:translateY(-110%);transition:transform 0.28s cubic-bezier(.4,0,.2,1);box-shadow:0 8px 24px rgba(0,0,0,0.12);`;
    if (navLinks) {
      const links = navLinks.cloneNode(true);
      links.style.cssText = 'display:flex;flex-direction:column;gap:0;';
      links.querySelectorAll('a').forEach(a => {
        a.style.cssText = 'display:block;padding:0.75rem 0;border-bottom:1px solid #f1f5f9;font-size:1rem;font-weight:600;color:#334155;';
        a.addEventListener('click', () => { mobileMenu.style.transform='translateY(-110%)'; const ic=toggle.querySelector('.material-symbols-outlined'); if(ic) ic.textContent='menu'; });
      });
      mobileMenu.appendChild(links);
    }
    const ctaDiv = document.createElement('div');
    ctaDiv.style.cssText = 'display:flex;gap:0.75rem;padding-top:0.5rem;flex-wrap:wrap;';
    ctaDiv.innerHTML = `<a href="tel:8097631623" class="btn btn-primary" style="flex:1;justify-content:center;min-width:130px;"><span class="material-symbols-outlined">call</span> 8097631623</a><a href="tel:8121951331" class="btn" style="flex:1;justify-content:center;background:#0f9d58;color:white;min-width:130px;"><span class="material-symbols-outlined">call</span> 8121951331</a>`;
    mobileMenu.appendChild(ctaDiv);
    document.body.appendChild(mobileMenu);
  }

  toggle.addEventListener('click', () => {
    const isOpen = mobileMenu.style.transform.includes('0') && !mobileMenu.style.transform.includes('110');
    mobileMenu.style.transform = isOpen ? 'translateY(-110%)' : 'translateY(0)';
    const ic = toggle.querySelector('.material-symbols-outlined');
    if (ic) ic.textContent = isOpen ? 'menu' : 'close';
  });

  function checkWidth() {
    const show = window.innerWidth <= 768;
    toggle.style.display = show ? 'flex' : 'none';
    toggle.style.alignItems = 'center'; toggle.style.justifyContent = 'center';
    if (!show) mobileMenu.style.transform = 'translateY(-110%)';
  }
  checkWidth();
  window.addEventListener('resize', checkWidth);
}

// ============================================================
// Smooth scroll
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const p = document.getElementById('mobile-nav-panel');
        if (p) p.style.transform = 'translateY(-110%)';
      }
    });
  });
}

// ============================================================
// Active nav highlight on scroll
// ============================================================
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navLinks.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + e.target.id) a.classList.add('active');
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => obs.observe(s));
}

// ============================================================
// Scroll animations (Intersection Observer)
// ============================================================
function initScrollAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    .anim-hidden { opacity: 0; transform: translateY(32px); transition: opacity 0.6s ease, transform 0.6s ease; }
    .anim-hidden.anim-left { transform: translateX(-32px); }
    .anim-hidden.anim-right { transform: translateX(32px); }
    .anim-hidden.anim-scale { transform: scale(0.94); }
    .anim-visible { opacity: 1 !important; transform: none !important; }
  `;
  document.head.appendChild(style);

  // Mark animatable elements
  document.querySelectorAll('.card, .section-header, .grid-3 > *, .grid-4 > *, .grid-2 > *, .hero-content, .stat-number').forEach((el, i) => {
    el.classList.add('anim-hidden');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('anim-visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.anim-hidden').forEach(el => obs.observe(el));
}

// ============================================================
// Counter animation for stats
// ============================================================
function initCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const raw = el.textContent.trim();
    const num = parseFloat(raw.replace(/[^0-9.]/g,''));
    const suffix = raw.replace(/[0-9.]/g,'');
    if (!num) return;
    let start = 0; const duration = 1800;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        obs.unobserve(el);
        const startTime = performance.now();
        function step(now) {
          const p = Math.min((now - startTime) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          const val = ease * num;
          el.textContent = (num < 100 ? Math.floor(val) : Math.round(val)) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    obs.observe(el);
  });
}

// ============================================================
// Toast notification
// ============================================================
function showToast(message, type = 'success') {
  const bg = type==='success'?'#16a34a':type==='error'?'#dc2626':'#0a66c2';
  const icon = type==='success'?'check_circle':type==='error'?'error':'info';
  const toast = document.createElement('div');
  toast.style.cssText = `position:fixed;bottom:6rem;right:1.5rem;z-index:9999;background:${bg};color:white;padding:0.875rem 1.25rem;border-radius:0.625rem;font-size:0.875rem;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.2);transform:translateY(20px);opacity:0;transition:all 0.3s ease;max-width:22rem;display:flex;align-items:center;gap:0.625rem;`;
  toast.innerHTML = `<span class="material-symbols-outlined" style="font-size:1rem;">${icon}</span> ${message}`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.transform = 'translateY(0)'; toast.style.opacity = '1'; });
  setTimeout(() => { toast.style.transform = 'translateY(20px)'; toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 4000);
}

// ============================================================
// Quote Form Modal with ₹ pricing
// ============================================================
function showQuoteModal(min, max, size, pickup, dest) {
  let modal = document.getElementById('quote-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'quote-modal';
    modal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);display:flex;align-items:center;justify-content:center;padding:1rem;backdrop-filter:blur(4px);';
    document.body.appendChild(modal);
    modal.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });
  }
  modal.innerHTML = `
    <div style="background:white;border-radius:1.25rem;padding:2.5rem;max-width:30rem;width:100%;box-shadow:0 32px 80px rgba(0,0,0,0.25);position:relative;animation:modalIn 0.3s ease;">
      <button onclick="document.getElementById('quote-modal').style.display='none'" style="position:absolute;top:1rem;right:1rem;background:#f1f5f9;border:none;border-radius:50%;width:2rem;height:2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;"><span class="material-symbols-outlined" style="font-size:1rem;">close</span></button>
      <div style="width:4rem;height:4rem;background:linear-gradient(135deg,#0a66c2,#0891b2);border-radius:1rem;display:flex;align-items:center;justify-content:center;margin-bottom:1.5rem;box-shadow:0 8px 20px rgba(10,102,194,0.3);">
        <span class="material-symbols-outlined" style="color:white;font-size:2rem;">price_check</span>
      </div>
      <h3 style="font-size:1.5rem;font-weight:800;margin-bottom:0.375rem;">Your Estimated Quote</h3>
      <p style="color:#64748b;font-size:0.875rem;margin-bottom:1.5rem;">Based on ${size}${pickup ? ' · ' + pickup + ' → ' + dest : ''}</p>
      <div style="background:linear-gradient(135deg,#f0f7ff,#e8f5e9);border-radius:1rem;padding:1.5rem;text-align:center;margin-bottom:1.5rem;border:1px solid #bfdbfe;">
        <div style="font-size:0.75rem;color:#64748b;text-transform:uppercase;letter-spacing:0.08em;font-weight:700;margin-bottom:0.5rem;">Estimated Price Range</div>
        <div style="font-size:2.75rem;font-weight:900;color:#0a66c2;letter-spacing:-0.02em;">₹${min.toLocaleString('en-IN')} – ₹${max.toLocaleString('en-IN')}</div>
        <div style="font-size:0.75rem;color:#64748b;margin-top:0.375rem;">Final price may vary by distance & floor access</div>
      </div>
      <div style="display:flex;gap:0.75rem;">
        <a href="tel:8121951331" class="btn btn-primary" style="flex:1;justify-content:center;font-size:0.9rem;padding:0.875rem;"><span class="material-symbols-outlined">call</span> Call Now</a>
        <button onclick="document.getElementById('quote-modal').style.display='none'" class="btn" style="flex:1;justify-content:center;background:#f1f5f9;font-size:0.9rem;padding:0.875rem;">Close</button>
      </div>
    </div>`;
  modal.style.display = 'flex';
}

function initQuoteForm() {
  const form = document.getElementById('quote-form');
  if (!form) return;
  // Add animation style
  if (!document.getElementById('modal-anim')) {
    const s = document.createElement('style');
    s.id = 'modal-anim';
    s.textContent = '@keyframes modalIn{from{opacity:0;transform:scale(0.92)}to{opacity:1;transform:scale(1)}}';
    document.head.appendChild(s);
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const inputs = form.querySelectorAll('input[type=text]');
    const pickup = inputs[0]?.value.trim() || '';
    const dest = inputs[1]?.value.trim() || '';
    const size = form.querySelector('select')?.value || '2 BHK';
    const btn = form.querySelector('button[type=submit]');
    if (!pickup) { showToast('Please enter a pickup location', 'error'); return; }
    if (btn) { btn.innerHTML = '<span class="material-symbols-outlined" style="animation:spin 1s linear infinite">progress_activity</span> Calculating...'; btn.disabled = true; }
    const prices = {
      '1 BHK / Studio': {min:3500,max:8000},
      '2 BHK': {min:7000,max:18000},
      '3 BHK+': {min:14000,max:35000},
      'Office Space': {min:20000,max:60000},
    };
    const range = prices[size] || prices['2 BHK'];
    setTimeout(() => {
      showQuoteModal(range.min, range.max, size, pickup, dest);
      if (btn) { btn.innerHTML = 'Get Price Estimate <span class="material-symbols-outlined">arrow_forward</span>'; btn.disabled = false; }
    }, 1200);
  });
}

// ============================================================
// AI Chat Widget
// ============================================================
function initAIChat() {
  const btn = document.getElementById('ai-chat-btn');
  const chatWindow = document.getElementById('ai-chat-window');
  if (!btn || !chatWindow) return;

  btn.addEventListener('click', () => chatWindow.classList.toggle('open'));
  const closeBtn = chatWindow.querySelector('.ai-chat-close');
  if (closeBtn) closeBtn.addEventListener('click', () => chatWindow.classList.remove('open'));

  const input = chatWindow.querySelector('.ai-chat-input input');
  const sendBtn = chatWindow.querySelector('.ai-chat-input button');
  const messages = chatWindow.querySelector('.ai-chat-messages');

  function appendMessage(text, role) {
    const div = document.createElement('div'); div.className = 'chat-bubble';
    if (role === 'user') {
      div.style.alignSelf = 'flex-end';
      div.innerHTML = `<div class="bubble-content" style="background:var(--primary);color:white;border-radius:1rem 1rem 0 1rem;border:none">${text}</div>`;
    } else {
      div.innerHTML = `<div class="bubble-content">${text}</div><div class="bubble-time">Just now</div>`;
    }
    messages.appendChild(div); messages.scrollTop = messages.scrollHeight; return div;
  }

  function getBotReply(t) {
    const l = t.toLowerCase();
    if (l.includes('track') || l.includes('shipment') || l.includes('status')) return 'Your shipment <strong>FT-8829-XQ</strong> is currently in transit. Driver Rajesh K. is 12 km from your destination. Expected delivery: Today by 5:30 PM.';
    if (l.includes('price') || l.includes('cost') || l.includes('rate') || l.includes('quote') || l.includes('charge')) return 'Our rates: 1 BHK – ₹3,500 to ₹8,000 | 2 BHK – ₹7,000 to ₹18,000 | 3 BHK+ – ₹14,000 to ₹35,000. Fill the quote form for an instant estimate!';
    if (l.includes('book') || l.includes('schedule') || l.includes('appoint')) return 'To book a move, visit our Services page or call us directly. Airtel: 8097631623 | Jio: 8121951331. Office hours: Mon–Sat, 10 AM – 8 PM.';
    if (l.includes('address') || l.includes('office') || l.includes('location') || l.includes('where')) return 'Our office: FatShe™ Packers Movers, IFEM, Plot No. 2, 2nd Floor, Kapil Vihar, Delhi – 110034. Near Pitampura Metro Station.';
    if (l.includes('insur') || l.includes('damage') || l.includes('safe') || l.includes('protect')) return 'All shipments include basic transit insurance. You can upgrade to comprehensive coverage during booking to protect high-value items.';
    if (l.includes('city') || l.includes('cover') || l.includes('serv')) return 'We serve 50+ cities including Delhi NCR, Mumbai, Bangalore, Hyderabad, Chennai, Pune, Kolkata, and more!';
    return 'Hello! I\'m here to help with your relocation. Call us: 📞 8097631623 (Airtel) | 8121951331 (Jio) | Email: contact@sheetal.net';
  }

  function sendMessage() {
    const text = input.value.trim(); if (!text) return;
    appendMessage(text, 'user'); input.value = '';
    const typing = appendMessage('<span style="display:inline-flex;gap:4px;align-items:center;"><span style="width:7px;height:7px;background:#94a3b8;border-radius:50%;display:inline-block;animation:dotB 1s infinite 0s"></span><span style="width:7px;height:7px;background:#94a3b8;border-radius:50%;display:inline-block;animation:dotB 1s infinite 0.2s"></span><span style="width:7px;height:7px;background:#94a3b8;border-radius:50%;display:inline-block;animation:dotB 1s infinite 0.4s"></span></span>', 'bot');
    setTimeout(() => { typing.remove(); appendMessage(getBotReply(text), 'bot'); }, 900);
  }

  if (sendBtn) sendBtn.addEventListener('click', sendMessage);
  if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

  if (!document.getElementById('fatshe-anim')) {
    const s = document.createElement('style'); s.id = 'fatshe-anim';
    s.textContent = '@keyframes dotB{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-6px)}}@keyframes spin{to{transform:rotate(360deg)}}';
    document.head.appendChild(s);
  }
}

// ============================================================
// Date input min
// ============================================================
function initDateInput() {
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(i => { if (!i.min) i.min = today; });
}

// ============================================================
// Newsletter
// ============================================================
function initNewsletter() {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    const btn = form.querySelector('button');
    const input = form.querySelector('input');
    if (!btn || !input) return;
    btn.addEventListener('click', () => {
      if (!input.value || !input.value.includes('@')) { showToast('Please enter a valid email address.', 'error'); return; }
      showToast('Subscribed! You will receive moving tips & exclusive offers.');
      input.value = '';
    });
  });
}

// ============================================================
// Admin Chart
// ============================================================
function initAdminChart() {
  const bars = document.querySelectorAll('.chart-bar');
  const labels = ['₹1,24,000','₹1,82,000','₹1,58,000','₹2,41,000','₹2,83,000','₹1,47,000','₹92,000'];
  bars.forEach((bar, i) => {
    bar.style.cursor = 'pointer';
    bar.addEventListener('mouseenter', () => { const t = document.getElementById('chart-tooltip'); if (t) { t.textContent = labels[i]; t.style.opacity = '1'; } });
    bar.addEventListener('mouseleave', () => { const t = document.getElementById('chart-tooltip'); if (t) t.style.opacity = '0'; });
    bar.addEventListener('click', () => showToast(`Revenue detail: ${labels[i]}`, 'info'));
  });
}

// ============================================================
// Booking / Driver Assignment
// ============================================================
function initBookingActions() {
  document.querySelectorAll('.assign-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const row = this.closest('tr');
      const id = row ? row.querySelector('.mono')?.textContent : '';
      showAssignModal(id || 'FT-0000');
    });
  });
}

function showAssignModal(bookingId) {
  let modal = document.getElementById('assign-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'assign-modal';
    modal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.6);display:flex;align-items:center;justify-content:center;padding:1rem;backdrop-filter:blur(4px);';
    document.body.appendChild(modal);
    modal.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });
  }
  const drivers = [
    { name: 'Rajesh Kumar', location: 'Pitampura, Delhi', status: 'Available', rating: '4.9' },
    { name: 'Suresh Singh', location: 'Sector 18, Noida', status: 'Available', rating: '4.8' },
    { name: 'Amit Sharma', location: 'DLF Phase 2, Gurgaon', status: 'Available', rating: '4.7' },
    { name: 'Vikram Patel', location: 'Sector 16, Faridabad', status: 'On Break', rating: '4.9' },
  ];
  modal.innerHTML = `
    <div style="background:white;border-radius:1.25rem;padding:2rem;max-width:28rem;width:100%;box-shadow:0 32px 80px rgba(0,0,0,0.25);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.25rem;">
        <div><h3 style="font-weight:800;font-size:1.125rem;">Assign Driver</h3><p style="color:#64748b;font-size:0.8rem;margin-top:0.125rem;">Booking: <strong style="color:var(--primary);">${bookingId}</strong></p></div>
        <button onclick="document.getElementById('assign-modal').style.display='none'" style="background:#f1f5f9;border:none;border-radius:50%;width:2rem;height:2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;"><span class="material-symbols-outlined" style="font-size:1rem;">close</span></button>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.625rem;margin-bottom:1.25rem;">
        ${drivers.map(d => `
          <label style="display:flex;align-items:center;gap:0.875rem;padding:0.875rem;border:1.5px solid #e2e8f0;border-radius:0.625rem;cursor:pointer;transition:border-color 0.2s;" onmouseover="this.style.borderColor='#0a66c2'" onmouseout="if(!this.querySelector('input').checked)this.style.borderColor='#e2e8f0'">
            <input type="radio" name="asgn_driver" value="${d.name}" style="accent-color:#0a66c2;width:1rem;height:1rem;" onchange="this.closest('label').style.borderColor='#0a66c2';document.querySelectorAll('label:not(:has(input:checked))').forEach(x=>x.style.borderColor='#e2e8f0')"/>
            <div style="width:2.25rem;height:2.25rem;border-radius:50%;background:#e8f1fb;display:flex;align-items:center;justify-content:center;font-weight:800;color:#0a66c2;flex-shrink:0;">${d.name[0]}</div>
            <div style="flex:1;">
              <div style="font-weight:700;font-size:0.875rem;">${d.name}</div>
              <div style="font-size:0.75rem;color:#64748b;">${d.location}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:0.75rem;color:#16a34a;font-weight:600;">${d.status}</div>
              <div style="font-size:0.75rem;color:#f59e0b;font-weight:600;">★ ${d.rating}</div>
            </div>
          </label>`).join('')}
      </div>
      <div style="display:flex;gap:0.75rem;">
        <button onclick="const s=document.querySelector('input[name=asgn_driver]:checked');if(s){showToast('Driver '+s.value+' assigned to '+${JSON.stringify(bookingId)});document.getElementById('assign-modal').style.display='none';}else showToast('Please select a driver','error');" class="btn btn-primary" style="flex:1;justify-content:center;">Confirm Assignment</button>
        <button onclick="document.getElementById('assign-modal').style.display='none'" class="btn" style="flex:1;justify-content:center;background:#f1f5f9;">Cancel</button>
      </div>
    </div>`;
  modal.style.display = 'flex';
}

// ============================================================
// Watch Video modal
// ============================================================
function initWatchVideo() {
  document.querySelectorAll('[data-action="watch-video"]').forEach(btn => {
    btn.addEventListener('click', () => {
      let modal = document.getElementById('video-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'video-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.88);display:flex;align-items:center;justify-content:center;padding:1rem;';
        modal.innerHTML = `
          <div style="background:#0f172a;border-radius:1.25rem;overflow:hidden;max-width:720px;width:100%;position:relative;box-shadow:0 32px 80px rgba(0,0,0,0.5);">
            <button onclick="document.getElementById('video-modal').style.display='none'" style="position:absolute;top:1rem;right:1rem;z-index:1;background:rgba(255,255,255,0.1);border:none;border-radius:50%;width:2.5rem;height:2.5rem;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;"><span class="material-symbols-outlined">close</span></button>
            <div style="aspect-ratio:16/9;background:linear-gradient(135deg,#1e293b,#0f172a);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.25rem;color:white;padding:3rem;">
              <div style="width:5rem;height:5rem;background:var(--primary);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 12px rgba(10,102,194,0.2);animation:pulse 2s infinite;"><span class="material-symbols-outlined" style="font-size:2.5rem;">play_arrow</span></div>
              <div style="text-align:center;">
                <p style="font-size:1.5rem;font-weight:800;margin-bottom:0.5rem;">FatShe™ – Smart Packers & Movers</p>
                <p style="font-size:1rem;color:#94a3b8;">Trusted by 10,000+ families across India</p>
              </div>
              <div style="display:flex;gap:1.5rem;margin-top:0.5rem;">
                <div style="text-align:center;"><div style="font-size:1.5rem;font-weight:900;color:var(--primary);">10k+</div><div style="font-size:0.75rem;color:#64748b;">Moves Done</div></div>
                <div style="text-align:center;"><div style="font-size:1.5rem;font-weight:900;color:#16a34a;">98%</div><div style="font-size:0.75rem;color:#64748b;">Satisfaction</div></div>
                <div style="text-align:center;"><div style="font-size:1.5rem;font-weight:900;color:#f59e0b;">50+</div><div style="font-size:0.75rem;color:#64748b;">Cities</div></div>
              </div>
            </div>
          </div>`;
        document.body.appendChild(modal);
        modal.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });
        if (!document.getElementById('pulse-style')) {
          const s = document.createElement('style'); s.id = 'pulse-style';
          s.textContent = '@keyframes pulse{0%,100%{box-shadow:0 0 0 12px rgba(10,102,194,0.2)}50%{box-shadow:0 0 0 24px rgba(10,102,194,0.05)}}';
          document.head.appendChild(s);
        }
      }
      modal.style.display = 'flex';
    });
  });
}

// ============================================================
// Dashboard quick action buttons
// ============================================================
function initDownloadActions() {
  document.querySelectorAll('[data-action="download-invoice"]').forEach(el => el.addEventListener('click', () => showToast('Invoice PDF downloaded successfully!')));
  document.querySelectorAll('[data-action="reschedule"]').forEach(el => el.addEventListener('click', () => showToast('To reschedule, call: 8121951331', 'info')));
  document.querySelectorAll('[data-action="contact-support"]').forEach(el => el.addEventListener('click', () => window.location.href = 'tel:8121951331'));
  document.querySelectorAll('[data-action="learn-more"]').forEach(el => el.addEventListener('click', () => showToast('Business Plus: ₹1,999/month. Call 8121951331 for details.', 'info')));
  document.querySelectorAll('[data-action="view-all"]').forEach(el => el.addEventListener('click', () => showToast('All bookings are visible in your dashboard.', 'info')));
}

// ============================================================
// Map zoom controls
// ============================================================
function initMapControls() {
  document.querySelectorAll('.map-zoom-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const ic = this.querySelector('.material-symbols-outlined')?.textContent;
      if (ic === 'my_location') showToast('Live location refreshed!', 'info');
      else showToast('Map zoom adjusted.', 'info');
    });
  });
}

// ============================================================
// Admin: New booking modal
// ============================================================
function initAdminNewBooking() {
  document.querySelectorAll('.btn-new-booking').forEach(btn => btn.addEventListener('click', showNewBookingModal));
}

function showNewBookingModal() {
  let modal = document.getElementById('new-booking-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'new-booking-modal';
    modal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.6);display:flex;align-items:center;justify-content:center;padding:1rem;backdrop-filter:blur(4px);';
    document.body.appendChild(modal);
    modal.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });
  }
  modal.innerHTML = `
    <div style="background:white;border-radius:1.25rem;padding:2rem;max-width:32rem;width:100%;box-shadow:0 32px 80px rgba(0,0,0,0.25);max-height:90vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;">
        <div><h3 style="font-weight:800;font-size:1.25rem;">Create New Booking</h3><p style="color:#64748b;font-size:0.8125rem;margin-top:0.125rem;">Fill in the customer and move details</p></div>
        <button onclick="document.getElementById('new-booking-modal').style.display='none'" style="background:#f1f5f9;border:none;border-radius:50%;width:2rem;height:2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;"><span class="material-symbols-outlined" style="font-size:1rem;">close</span></button>
      </div>
      <div style="display:flex;flex-direction:column;gap:1rem;">
        <div><label style="display:block;font-size:0.8125rem;font-weight:600;margin-bottom:0.4rem;color:#374151;">Customer Name</label><input type="text" placeholder="e.g. Ramesh Sharma" style="width:100%;padding:0.625rem 0.875rem;border:1.5px solid #e2e8f0;border-radius:0.5rem;font-size:0.875rem;outline:none;font-family:inherit;" onfocus="this.style.borderColor='#0a66c2'" onblur="this.style.borderColor='#e2e8f0'"/></div>
        <div><label style="display:block;font-size:0.8125rem;font-weight:600;margin-bottom:0.4rem;color:#374151;">Phone Number</label><input type="tel" placeholder="+91 98765 43210" style="width:100%;padding:0.625rem 0.875rem;border:1.5px solid #e2e8f0;border-radius:0.5rem;font-size:0.875rem;outline:none;font-family:inherit;" onfocus="this.style.borderColor='#0a66c2'" onblur="this.style.borderColor='#e2e8f0'"/></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
          <div><label style="display:block;font-size:0.8125rem;font-weight:600;margin-bottom:0.4rem;color:#374151;">Pickup City</label><input type="text" placeholder="e.g. Delhi" style="width:100%;padding:0.625rem 0.875rem;border:1.5px solid #e2e8f0;border-radius:0.5rem;font-size:0.875rem;outline:none;font-family:inherit;" onfocus="this.style.borderColor='#0a66c2'" onblur="this.style.borderColor='#e2e8f0'"/></div>
          <div><label style="display:block;font-size:0.8125rem;font-weight:600;margin-bottom:0.4rem;color:#374151;">Destination City</label><input type="text" placeholder="e.g. Mumbai" style="width:100%;padding:0.625rem 0.875rem;border:1.5px solid #e2e8f0;border-radius:0.5rem;font-size:0.875rem;outline:none;font-family:inherit;" onfocus="this.style.borderColor='#0a66c2'" onblur="this.style.borderColor='#e2e8f0'"/></div>
        </div>
        <div><label style="display:block;font-size:0.8125rem;font-weight:600;margin-bottom:0.4rem;color:#374151;">Service Type</label><select style="width:100%;padding:0.625rem 0.875rem;border:1.5px solid #e2e8f0;border-radius:0.5rem;font-size:0.875rem;outline:none;background:white;font-family:inherit;" onfocus="this.style.borderColor='#0a66c2'" onblur="this.style.borderColor='#e2e8f0'"><option>Household Shifting (1 BHK)</option><option>Household Shifting (2 BHK)</option><option>Household Shifting (3 BHK+)</option><option>Office Relocation</option><option>Vehicle Transport</option><option>Warehouse & Storage</option></select></div>
        <div><label style="display:block;font-size:0.8125rem;font-weight:600;margin-bottom:0.4rem;color:#374151;">Moving Date</label><input type="date" style="width:100%;padding:0.625rem 0.875rem;border:1.5px solid #e2e8f0;border-radius:0.5rem;font-size:0.875rem;outline:none;font-family:inherit;" onfocus="this.style.borderColor='#0a66c2'" onblur="this.style.borderColor='#e2e8f0'"/></div>
      </div>
      <div style="display:flex;gap:0.75rem;margin-top:1.5rem;">
        <button onclick="const id='FT-'+Math.random().toString(36).substr(2,4).toUpperCase();showToast('Booking created! ID: '+id);document.getElementById('new-booking-modal').style.display='none';" class="btn btn-primary" style="flex:1;justify-content:center;padding:0.875rem;">Create Booking</button>
        <button onclick="document.getElementById('new-booking-modal').style.display='none'" class="btn" style="flex:1;justify-content:center;background:#f1f5f9;padding:0.875rem;">Cancel</button>
      </div>
    </div>`;
  modal.style.display = 'flex';
}

// ============================================================
// Parallax on hero
// ============================================================
function initHeroParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
  }, { passive: true });
}

// ============================================================
// Animate feature cards on hover (services page)
// ============================================================
function initServiceCards() {
  document.querySelectorAll('[data-service]').forEach(btn => {
    btn.addEventListener('click', function() {
      const root = window.location.pathname.includes('/pages/') ? '../' : '';
      window.location.href = root + 'index.html#quote';
    });
  });
}

// ============================================================
// Init
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Auth nav
  if (typeof renderNavAuth === 'function') renderNavAuth();

  initMobileNav();
  initSmoothScroll();
  initNavHighlight();
  initScrollAnimations();
  initCounters();
  initQuoteForm();
  initAIChat();
  initDateInput();
  initNewsletter();
  initAdminChart();
  initBookingActions();
  initWatchVideo();
  initDownloadActions();
  initMapControls();
  initAdminNewBooking();
  initHeroParallax();
  initServiceCards();
});
