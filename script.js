/* =============================================
   POCKET UNIVERSE — script.js
   All interactivity, animations, and effects
   ============================================= */

'use strict';

/* ============================================
   1. TWINKLING STAR CANVAS
   ============================================ */
(function initStarCanvas() {
  const canvas = document.getElementById('starCanvas');
  const ctx    = canvas.getContext('2d');

  let stars = [];
  const STAR_COUNT = 180;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStar() {
    return {
      x:        Math.random() * canvas.width,
      y:        Math.random() * canvas.height,
      radius:   Math.random() * 1.4 + 0.2,
      opacity:  Math.random(),
      speed:    Math.random() * 0.005 + 0.002,
      phase:    Math.random() * Math.PI * 2,
      color:    Math.random() > 0.85
                  ? (Math.random() > 0.5 ? '#C4B5FD' : '#F9A8D4')
                  : '#ffffff',
    };
  }

  function initStars() {
    stars = Array.from({ length: STAR_COUNT }, createStar);
  }

  function drawStars(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(function(star) {
      star.opacity = 0.3 + 0.7 * Math.abs(Math.sin(time * star.speed + star.phase));
      ctx.save();
      ctx.globalAlpha = star.opacity;
      ctx.fillStyle   = star.color;
      ctx.shadowBlur  = star.radius > 1 ? 6 : 0;
      ctx.shadowColor = star.color;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function loop(time) {
    drawStars(time * 0.001);
    requestAnimationFrame(loop);
  }

  resize();
  initStars();
  requestAnimationFrame(loop);

  window.addEventListener('resize', function() {
    resize();
    initStars();
  });
})();


/* ============================================
   2. FADE-IN ON SCROLL (Intersection Observer)
   ============================================ */
(function initFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  els.forEach(function(el) { observer.observe(el); });
})();


/* ============================================
   3. ENTER UNIVERSE BUTTON
   ============================================ */
document.getElementById('btnEnter').addEventListener('click', function() {
  var target = document.getElementById('memories');
  target.scrollIntoView({ behavior: 'smooth' });
});


/* ============================================
   4. FLOATING MINI-NAV
   ============================================ */
(function initFloatNav() {
  var toggle = document.getElementById('floatNavToggle');
  var nav    = document.getElementById('floatNav');

  toggle.addEventListener('click', function() {
    nav.classList.toggle('open');
  });

  document.querySelectorAll('.float-nav-item').forEach(function(item) {
    item.addEventListener('click', function() {
      var targetId = item.dataset.target;
      var el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      nav.classList.remove('open');
    });
  });

  // Close nav when clicking outside
  document.addEventListener('click', function(e) {
    if (!nav.contains(e.target)) {
      nav.classList.remove('open');
    }
  });

  // Show nav only after scrolling past landing
  var landing = document.getElementById('landing');
  window.addEventListener('scroll', function() {
    var landingBottom = landing.getBoundingClientRect().bottom;
    if (landingBottom < 0) {
      nav.classList.add('visible');
    } else {
      nav.classList.remove('visible');
      nav.classList.remove('open');
    }
  }, { passive: true });
})();


/* ============================================
   5. MEMORY CONSTELLATION — polaroid click
   ============================================ */
var memories = [
  {
    title:   'The First Time We Met',
    caption: 'Looking back, it’s funny how one simple meeting could change so much. I didn’t know then that you would become such an important part of my life. If I could relive one beginning, I’d gladly choose this one again.',
    img:     'pics/image1.jpg'
  },
  {
    title:   'Our Kid, Bibo',
    caption: 'Somewhere between all our conversations and memories, Bibo somehow became our little child. Tiny, fluffy, and completely unaware of how much joy he brings us. Every picture of him feels like a small piece of home.',
    img:     'pics/image2.jpg'
  },
  {
    title:   'Side by Side',
    caption: 'The universe feels a little less overwhelming when I know you’re walking through it beside me. Some memories shine not because of where we were, but because we were there together.',
    img:     'pics/image3.jpg'
  },
  {
    title:   'A Day Worth Saving',
    caption: 'Out of all the days that came and went, this is one I wanted to keep. A snapshot of happiness, frozen in time. Whenever I look back at it, I remember exactly how warm and wonderful that day felt.',
    img:     'pics/image4.jpg'
  },
  {
    title:   'If I Had To Choose One',
    caption: 'ut of all the stars in this constellation of memories, this one shines a little brighter. It carries a feeling I never want to forget and a moment I would revisit a thousand times over.',
    img:     'pics/image5.jpg'
  },
];

var memoryModal   = document.getElementById('memoryModal');
var memModalImg   = document.getElementById('memoryModalImg');
var memModalTitle = document.getElementById('memoryModalTitle');
var memModalCap   = document.getElementById('memoryModalCaption');

document.querySelectorAll('.polaroid').forEach(function(pol) {
  pol.addEventListener('click', function() {
    var idx = parseInt(pol.dataset.index, 10);
    var m   = memories[idx];
    if (!m) return;
    memModalImg.src              = m.img;
    memModalImg.alt              = m.title;
    memModalTitle.textContent    = m.title;
    memModalCap.textContent      = m.caption;
    openModal(memoryModal);
  });
});


/* ============================================
   7. LETTER PLANET
   ============================================ */
var letterPlanet = document.getElementById('letterPlanet');
var letterModal  = document.getElementById('letterModal');

letterPlanet.addEventListener('click', function() {
  letterModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  createParticleBurst(letterPlanet, '#C4B5FD', 16);
});

letterModal.addEventListener('click', function(e) {
  if (e.target === letterModal) closeModal(letterModal);
});


/* ============================================
   8. WISH GALAXY — star click
   ============================================ */
var wishPopup = document.getElementById('wishPopup');
var wishText  = document.getElementById('wishText');

document.querySelectorAll('.wish-star').forEach(function(star) {
  star.addEventListener('click', function() {
    var wish = star.dataset.wish;
    wishText.textContent = wish;
    openModal(wishPopup);
    createParticleBurst(star, '#fde68a', 16);
  });
});

wishPopup.addEventListener('click', function(e) {
  if (e.target === wishPopup) closeModal(wishPopup);
});


/* ============================================
   9. SECRET STAR
   ============================================ */
var secretStar  = document.getElementById('secretStar');
var secretModal = document.getElementById('secretModal');

secretStar.addEventListener('click', function() {
  openModal(secretModal);
  secretStar.style.display = 'none';
  createParticleBurst(secretStar, '#C4B5FD', 30);
});


/* ============================================
   10. MODAL CLOSE BUTTONS
   ============================================ */
document.querySelectorAll('.modal-close').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var modalId = btn.dataset.modal;
    var modal   = document.getElementById(modalId);
    if (modal) closeModal(modal);
  });
});

[memoryModal, secretModal].forEach(function(modal) {
  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeModal(modal);
  });
});


/* ============================================
   11. FINAL — MAKE A WISH BUTTON + CONFETTI
   ============================================ */
var btnWish        = document.getElementById('btnWish');
var confettiCanvas = document.getElementById('confettiCanvas');
var confettiCtx    = confettiCanvas.getContext('2d');
var confettiPieces = [];
var confettiRunning = false;

function resizeConfetti() {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

resizeConfetti();
window.addEventListener('resize', resizeConfetti);

var CONFETTI_COLORS = [
  '#A78BFA', '#C4B5FD', '#F9A8D4', '#fde68a',
  '#a5f3fc', '#6ee7b7', '#ffffff', '#F9A8D4'
];

function spawnConfetti(count) {
  for (var i = 0; i < count; i++) {
    confettiPieces.push({
      x:        Math.random() * confettiCanvas.width,
      y:        -20 - Math.random() * 100,
      vx:       (Math.random() - 0.5) * 3,
      vy:       2 + Math.random() * 4,
      rot:      Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 8,
      size:     5 + Math.random() * 7,
      color:    CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      shape:    Math.random() > 0.6 ? 'star' : 'rect',
      alpha:    1,
      life:     1
    });
  }
}

function drawStar5(ctx, x, y, r, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle   = color;
  ctx.shadowBlur  = 4;
  ctx.shadowColor = color;
  ctx.beginPath();
  for (var i = 0; i < 5; i++) {
    var angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    var xi = x + r * Math.cos(angle);
    var yi = y + r * Math.sin(angle);
    if (i === 0) { ctx.moveTo(xi, yi); } else { ctx.lineTo(xi, yi); }
    var ia = angle + Math.PI / 5;
    ctx.lineTo(x + r * 0.4 * Math.cos(ia), y + r * 0.4 * Math.sin(ia));
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function animateConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces.forEach(function(p) {
    p.x   += p.vx;
    p.y   += p.vy;
    p.rot += p.rotSpeed;
    p.vy  += 0.05;
    p.alpha -= 0.004;

    if (p.y > confettiCanvas.height + 20 || p.alpha <= 0) {
      p.life = 0;
    }

    if (p.shape === 'star') {
      drawStar5(confettiCtx, p.x, p.y, p.size, p.color, Math.max(0, p.alpha));
    } else {
      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.alpha);
      confettiCtx.fillStyle   = p.color;
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot * Math.PI / 180);
      confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      confettiCtx.restore();
    }
  });

  confettiPieces = confettiPieces.filter(function(p) { return p.life > 0; });

  if (confettiPieces.length > 0 || confettiRunning) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

btnWish.addEventListener('click', function() {
  confettiRunning = true;
  spawnConfetti(200);
  setTimeout(function() { spawnConfetti(150); }, 400);
  setTimeout(function() { spawnConfetti(100); }, 800);
  setTimeout(function() { confettiRunning = false; }, 3500);
  animateConfetti();

  btnWish.textContent = 'Wish Granted!';
  btnWish.style.background = 'linear-gradient(135deg, rgba(249,168,212,0.4), rgba(167,139,250,0.4))';
  setTimeout(function() {
    btnWish.textContent = 'Make A Wish';
    btnWish.style.background = '';
  }, 3500);
});


/* ============================================
   12. PARTICLE BURST (helper)
   ============================================ */
function createParticleBurst(element, color, count) {
  color = color || '#C4B5FD';
  count = count || 16;
  var rect = element.getBoundingClientRect();
  var cx   = rect.left + rect.width  / 2;
  var cy   = rect.top  + rect.height / 2;

  for (var i = 0; i < count; i++) {
    var particle = document.createElement('div');
    var angle    = (360 / count) * i;
    var distance = 40 + Math.random() * 60;
    var rad      = angle * Math.PI / 180;
    var tx       = Math.cos(rad) * distance;
    var ty       = Math.sin(rad) * distance;
    var size     = 4 + Math.random() * 5;

    particle.style.position   = 'fixed';
    particle.style.left       = cx + 'px';
    particle.style.top        = cy + 'px';
    particle.style.width      = size + 'px';
    particle.style.height     = size + 'px';
    particle.style.borderRadius = '50%';
    particle.style.background = color;
    particle.style.pointerEvents = 'none';
    particle.style.zIndex     = '9998';
    particle.style.boxShadow  = '0 0 6px ' + color;
    particle.style.transform  = 'translate(-50%, -50%)';
    particle.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.6s ease';
    document.body.appendChild(particle);

    /* Trigger animation on next frame */
    (function(p, tx, ty) {
      requestAnimationFrame(function() {
        p.style.transform = 'translate(calc(-50% + ' + tx + 'px), calc(-50% + ' + ty + 'px))';
        p.style.opacity   = '0';
      });
      setTimeout(function() { p.remove(); }, 700);
    })(particle, tx, ty);
  }
}


/* ============================================
   13. PARALLAX ON SCROLL (subtle)
   ============================================ */
window.addEventListener('scroll', function() {
  var scrollY = window.scrollY;
  var planets = document.querySelectorAll('.planet-a, .planet-b, .planet-c, .planet-d');
  planets.forEach(function(p, i) {
    var speed = 0.04 + i * 0.01;
    p.style.transform = 'translateY(' + (scrollY * speed) + 'px)';
  });
}, { passive: true });


/* ============================================
   14. MODAL OPEN / CLOSE HELPERS
   ============================================ */
function openModal(modal) {
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open, .letter-modal.open, .wish-popup.open').forEach(function(m) {
      closeModal(m);
    });
  }
});


/* ============================================
   15. TIMELINE ORBIT — responsive positions
   ============================================ */
(function positionOrbitYears() {
  function update() {
    var container = document.querySelector('.timeline-container');
    if (!container) return;
    var size   = container.offsetWidth;
    var radius = size * 0.43;
    var cx     = size / 2;
    var cy     = size / 2;
    var years  = document.querySelectorAll('.orbit-year');

    years.forEach(function(year, i) {
      var angle = (i / years.length) * Math.PI * 2 - Math.PI / 2;
      var x     = cx + radius * Math.cos(angle);
      var y     = cy + radius * Math.sin(angle);
      year.style.left      = x + 'px';
      year.style.top       = y + 'px';
      year.style.transform = 'translate(-50%, -50%)';
    });
  }

  update();
  window.addEventListener('resize', update);
})();


/* ============================================
   16. SHOOTING STAR — random occasional
   ============================================ */
(function shootingStars() {
  function shoot() {
    var canvas  = document.getElementById('starCanvas');
    var ctx     = canvas.getContext('2d');
    var startX  = Math.random() * canvas.width * 0.7;
    var startY  = Math.random() * canvas.height * 0.3;
    var angle   = Math.PI / 6 + Math.random() * 0.3;
    var speed   = 8 + Math.random() * 6;
    var length  = 80 + Math.random() * 60;
    var progress = 0;

    function draw() {
      progress += speed;
      var x  = startX + progress * Math.cos(angle);
      var y  = startY + progress * Math.sin(angle);
      var x0 = x - length * Math.cos(angle);
      var y0 = y - length * Math.sin(angle);
      var grad = ctx.createLinearGradient(x0, y0, x, y);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(1, 'rgba(255,255,255,0.8)');

      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth   = 1.5;
      ctx.shadowBlur  = 4;
      ctx.shadowColor = '#fff';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.restore();

      if (progress < canvas.width) {
        requestAnimationFrame(draw);
      }
    }

    draw();
  }

  function schedule() {
    setTimeout(function() {
      shoot();
      schedule();
    }, 4000 + Math.random() * 8000);
  }

  schedule();
})();