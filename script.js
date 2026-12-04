// Signature dishes & floating ingredients data for hero carousel
var T = [
  {
    n: 'TANDOORI',
    img: 'images/plate-tandoori.png',
    round: false,
    price: '$18',
    d: 'Charred tandoori skewers, mint chutney, pickled red onion & zesty yellow chilli.',
    fl: ['yellowchilli', 'lemon', 'onion', 'cilantro', 'yellowchilli', 'lemon']
  },
  {
    n: 'PANEER TIKKA',
    img: 'images/plate-paneer.png',
    round: false,
    price: '$20',
    d: 'Golden grilled paneer skewers in rich yellow masala curry with herb basmati rice & crisp red onion.',
    fl: ['yellowchilli', 'onion', 'cilantro', 'garlic', 'redchilli', 'onion']
  },
  {
    n: 'BIRYANI',
    img: 'images/plate-biryani.png',
    round: false,
    price: '$22',
    d: 'Saffron basmati rice, roasted cashews, crispy shallots, whole spices & fresh mint.',
    fl: ['staranise', 'yellowchilli', 'cilantro', 'onion', 'garlic', 'staranise']
  },
  {
    n: 'CHILLIWOK',
    img: 'images/plate-chilliwok.png',
    round: false,
    price: '$19',
    d: 'Crispy wok-tossed chilli glaze, bell peppers, toasted sesame, scallions & yellow chilli.',
    fl: ['yellowchilli', 'redchilli', 'garlic', 'onion', 'cilantro', 'yellowchilli']
  }
];

var ING = {
  yellowchilli: 'images/ing-yellowchilli.png',
  redchilli: 'images/ing-redchilli.png',
  lemon: 'images/ing-lemon.png',
  onion: 'images/ing-onion.png',
  cilantro: 'images/ing-cilantro.png',
  garlic: 'images/ing-garlic.png',
  staranise: 'images/ing-staranise.png'
};

// Preload all plate and ingredient images for smooth transitions
T.forEach(function (t) { var im = new Image(); im.src = t.img; });
Object.keys(ING).forEach(function (k) { var im = new Image(); im.src = ING[k]; });

// Hero carousel state & deterministic pseudo-random generator
var i = 0, busy = false;
var $ = function (id) { return document.getElementById(id); };

function rnd(s) {
  return function () {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

// Render active dish plate image HTML
function plateHTML(t) {
  return '<img src="' + t.img + '" alt="' + t.n + '"' + (t.round ? ' class="round"' : '') + '>';
}

// Render floating ingredient badges around the hero plate
var P = [[46, 20, 7.5], [82, 18, 8], [86, 62, 8], [48, 68, 7.5], [64, 14, 6.5], [70, 75, 7.5]];

function floats(t) {
  var h = '', r = rnd(5 + i);
  P.forEach(function (p, k) {
    var kind = t.fl[k % t.fl.length];
    var rot = Math.round((r() - 0.5) * 45);
    h += '<div class="fl" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + '%;animation-delay:-' + (r() * 4).toFixed(1) + 's"><img src="' + ING[kind] + '" alt="' + kind + '" style="transform:rotate(' + rot + 'deg)"></div>';
  });
  return h;
}

// Split title into per-character <i> spans while preserving word spaces
function letters(n) {
  return n.split('').map(function (ch, k) {
    return '<i style="transition-delay:' + (k * 35) + 'ms">' + (ch === ' ' ? '&nbsp;' : ch) + '</i>';
  }).join('');
}

// Render active hero dish with enter transition
function show(first) {
  var t = T[i];
  $('t').innerHTML = letters(t.n);
  $('heroDesc').textContent = t.d;
  $('pl').innerHTML = plateHTML(t);
  $('floats').innerHTML = floats(t);
  if (first) return;
  $('t').classList.add('enter');
  $('pl').classList.add('enter');
  $('heroDesc').classList.add('enter');
  $('heroCta').classList.add('enter');
  void $('t').offsetWidth;
  requestAnimationFrame(function () {
    $('t').classList.remove('enter');
    $('pl').classList.remove('enter');
    $('floats').classList.remove('out');
    $('heroDesc').classList.remove('enter');
    $('heroCta').classList.remove('enter');
  });
}

// Animate dish transition when scroll or arrow changes active slide
function go(n) {
  if (n === i || busy) return;
  busy = true;
  $('t').classList.add('exit');
  $('pl').classList.add('exit');
  $('floats').classList.add('out');
  $('heroDesc').classList.add('exit');
  $('heroCta').classList.add('exit');
  setTimeout(function () {
    $('t').classList.remove('exit');
    $('pl').classList.remove('exit');
    $('heroDesc').classList.remove('exit');
    $('heroCta').classList.remove('exit');
    i = n;
    show(false);
    setTimeout(function () {
      busy = false;
      onScroll();
    }, 900);
  }, 650);
}

// Sync hero plate switching and horizontal gallery track with page scroll
function span() {
  return Math.max(1, $('sc').offsetHeight - innerHeight);
}

function prog() {
  var sc = $('sc');
  return Math.min(1, Math.max(0, -sc.getBoundingClientRect().top / span()));
}

function onScroll() {
  var p = prog();
  go(Math.min(T.length - 1, Math.floor(p * T.length)));
  var gal = $('gallery'), gt = $('galTrack');
  if (gal && gt) {
    var gSpan = Math.max(1, gal.offsetHeight - innerHeight);
    var gp = Math.min(1, Math.max(0, -gal.getBoundingClientRect().top / gSpan));
    var maxShift = Math.max(0, gt.scrollWidth - innerWidth + 40);
    gt.style.transform = 'translate3d(' + (-gp * maxShift).toFixed(1) + 'px,0,0)';
  }
}

function jump(n) {
  scrollTo({ top: $('sc').offsetTop + (n + .5) / T.length * span(), behavior: 'smooth' });
}

// Smooth scroll controls for hero arrows and nav/footer links
$('prev').onclick = function () { jump((i - 1 + T.length) % T.length); };
$('next').onclick = function () { jump((i + 1) % T.length); };
document.querySelectorAll('[data-scroll]').forEach(function (el) {
  el.onclick = function () {
    if (el.closest('.nav-links')) {
      document.querySelectorAll('.nav-links > span').forEach(function (s) { s.classList.remove('on'); });
      el.classList.add('on');
    }
    var t = document.querySelector(el.dataset.scroll);
    if (t) t.scrollIntoView({ behavior: 'smooth' });
  };
});

// Contact form submission feedback
var cform = $('cform');
if (cform) {
  cform.onsubmit = function (e) {
    e.preventDefault();
    $('cmsg').classList.add('show');
    cform.reset();
  };
}

// Table reservation drawer open/close and form submission
var rmodal = $('reserveModal'), rbtn = $('openReserve'), rclose = $('closeReserve'), rback = $('reserveBackdrop'), rform = $('rform'), rmsg = $('rmsg'), rdate = $('rdate');
if (rdate) rdate.min = new Date().toISOString().split('T')[0];
function openReserve() {
  if (!rmodal) return;
  rmodal.classList.add('open');
  rmodal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  if (rmsg) rmsg.classList.remove('show');
  setTimeout(function () { if ($('rname')) $('rname').focus(); }, 180);
}
function closeReserve() {
  if (!rmodal || !rmodal.classList.contains('open')) return;
  rmodal.classList.remove('open');
  rmodal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (rbtn) rbtn.focus();
}
if (rbtn) rbtn.onclick = openReserve;
if (rclose) rclose.onclick = closeReserve;
if (rback) rback.onclick = closeReserve;
addEventListener('keydown', function (e) { if (e.key === 'Escape') closeReserve(); });
if (rform) {
  rform.onsubmit = function (e) {
    e.preventDefault();
    if (rmsg) rmsg.classList.add('show');
    rform.reset();
  };
}
// Initialize scroll listeners, first hero dish, loader fade-out, and stats counter
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
show(true);
onScroll();
setTimeout(function () {
  var ld = $('loader');
  if (ld) ld.classList.add('hide');
}, 2400);

var statsEl = document.querySelector('.about-stats');
if (statsEl && 'IntersectionObserver' in window) {
  var obs = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();
    statsEl.querySelectorAll('[data-count]').forEach(function (el) {
      var target = +el.dataset.count;
      var sfx = el.dataset.suffix || '';
      var start = performance.now();
      var dur = 1400;
      function tick(now) {
        var t = Math.min(1, (now - start) / dur);
        var ease = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * ease) + sfx;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.35 });
  obs.observe(statsEl);
}
