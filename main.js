var D = document, root = D.documentElement, $ = function (s, c) { return [].slice.call((c || D).querySelectorAll(s)); };
var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
root.classList.remove('no-js');

/* formulário */
var form = D.getElementById('form-news'), flds = $('.fld input', form), pbar = $('.fprog i', form)[0], sbtn = $('.btn--full', form)[0], lbl = $('.bt', form)[0];
function ok(i) { return i.type === 'email' ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value) : i.value.trim().length > 2; }
function prog() {
  pbar.style.width = (flds.filter(ok).length / flds.length * 100) + '%';
  flds.forEach(function (i) { i.parentNode.classList.toggle('good', ok(i)); });
}
form.addEventListener('input', prog);
form.addEventListener('submit', function (e) {
  e.preventDefault();
  var bad = flds.filter(function (i) { return !ok(i); });
  if (bad.length) {
    bad.forEach(function (i) { var p = i.parentNode; p.classList.remove('err'); void p.offsetWidth; p.classList.add('err'); });
    bad[0].focus(); return;
  }
  sbtn.classList.add('load');
  setTimeout(function () {
    sbtn.classList.remove('load'); sbtn.classList.add('done');
    lbl.textContent = '✓ Inscrição confirmada'; form.querySelector('.ok').hidden = false;
    setTimeout(function () {
      form.reset(); prog(); sbtn.classList.remove('done'); lbl.textContent = 'Quero receber novidades'; form.querySelector('.ok').hidden = true;
    }, 3500);
  }, 1300);
});

/* antes e depois: toque no celular */
$('.flip').forEach(function (c) {
  c.addEventListener('click', function () { if (!fine) c.classList.toggle('is-flipped'); });
});

/* separa títulos em palavras */
function split(el) {
  var words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = words.map(function (w, i) {
    return '<span class="w" aria-hidden="true"><i style="--d:' + (i * 0.09) + 's">' + w + '</i></span>';
  }).join(' ');
  el.classList.add('sp');
}
$('.hero h1, h2').forEach(split);

/* aparece ao rolar */
var io = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (!e.isIntersecting) return;
    var t = e.target; io.unobserve(t); if (t._w) t = t._w; t.classList.add('in');
    if (t.classList.contains('rv') || t.classList.contains('wipe'))
      setTimeout(function () { t.classList.remove('rv', 'wipe', 'in'); t.style.transitionDelay = ''; }, 1700);
  });
}, { threshold: .15 });

function init() {
  $('.sp').forEach(function (el) { io.observe(el); });
  var up = ['.hero .eyebrow', '.hero__txt p:not(.eyebrow)', '.hero .btn', '.sobre__txt h3', '.sobre__txt p', '.card', '.mini', '.sub', '.flip', '.news p', '.news form'];
  up.forEach(function (s) {
    $(s).forEach(function (el, i) {
      el.classList.add('rv');
      el.style.transitionDelay = (s.indexOf('hero') > -1 ? .5 + i * .15 : (i % 4) * .12) + 's';
      el.style.transition = 'opacity .9s ease, transform .9s cubic-bezier(.2,.7,.2,1)';
      io.observe(el);
    });
  });
  ['.hero__img', '.sobre__in > img'].forEach(function (s) {
    $(s).forEach(function (el) { el.classList.add('wipe'); el.parentNode._w = el; io.observe(el.parentNode); });
  });
}

/* tela de abertura */
var done = false;
function ready() {
  if (done) return; done = true;
  $('.loader')[0].classList.add('gone'); root.classList.add('ready'); init();
}
addEventListener('load', function () { setTimeout(ready, 1500); });
setTimeout(ready, 3800);
setTimeout(function () { $('.wipe').forEach(function (el) { el.classList.add('in'); }); }, 7000);

/* rolagem: barra, topo, parallax, menu ativo */
var topo = $('.topo')[0], bar = $('.progress')[0], btnTop = $('.top')[0], heroImg = $('.hero__img img')[0], amb = $('.sobre__in > img')[0];
function onScroll() {
  var y = scrollY, max = root.scrollHeight - innerHeight;
  bar.style.width = (y / max * 100) + '%';
  topo.classList.toggle('stuck', y > 40);
  btnTop.classList.toggle('show', y > 700);
  if (y < 900) heroImg.style.translate = '0 ' + (y * .1) + 'px';
  var r = amb.getBoundingClientRect();
  amb.style.translate = '0 ' + (((r.top + r.height / 2) - innerHeight / 2) * -.06) + 'px';
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
btnTop.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });

var links = $('.topo nav a');
var spy = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$('main section[id]').forEach(function (s) { spy.observe(s); });

/* interações com mouse (só computador) */
if (fine) {

  $('.card, .mini').forEach(function (el) {
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = 'perspective(900px) rotateX(' + (-y * 7) + 'deg) rotateY(' + (x * 7) + 'deg) translateY(-6px)';
      el.style.setProperty('--mx', (x + .5) * 100 + '%'); el.style.setProperty('--my', (y + .5) * 100 + '%');
    });
    el.addEventListener('mouseleave', function () { el.style.transform = ''; });
  });

  $('.btn, .zap, .social a, .top').forEach(function (el) {
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .25) + 'px,' + ((e.clientY - r.top - r.height / 2) * .25) + 'px)';
    });
    el.addEventListener('mouseleave', function () { el.style.transform = ''; });
  });
}

