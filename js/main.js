// Etech Guitar Workshop - interaksi laman
(function () {
  var WA = 'https://wa.me/60172898369';

  // FAQ: satu soalan terbuka pada satu masa
  var items = document.querySelectorAll('.et-qa');
  items.forEach(function (item) {
    var btn = item.querySelector('button');
    btn.addEventListener('click', function () {
      var wasOpen = item.classList.contains('is-open');
      items.forEach(function (other) {
        other.classList.remove('is-open');
        other.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Borang pertanyaan: susun mesej WhatsApp
  var nama = document.getElementById('n');
  var model = document.getElementById('g');
  var masalah = document.getElementById('m');
  var link = document.getElementById('wa-form-link');
  function clean(v) { return (v || '').replace(/\s+/g, ' ').trim(); }
  function lower(v) { return v ? v.charAt(0).toLowerCase() + v.slice(1) : v; }
  function buildMessage() {
    var n = clean(nama.value), g = clean(model.value);
    var m = lower(clean(masalah.value).replace(/[.!]+$/, ''));
    var msg = 'Hi Etech, ' + (n ? 'saya ' + n + '. ' : '');
    if (g && m) msg += 'Saya ada gitar ' + g + ' dan masalahnya ' + m + '. ';
    else if (g) msg += 'Saya ada gitar ' + g + ' yang perlu disetup. ';
    else if (m) msg += 'Gitar saya ada masalah ' + m + '. ';
    else msg += 'Saya nak tanya tentang setup gitar. ';
    return msg + 'Boleh cadangkan servis yang sesuai? Terima kasih.';
  }
  function update() { link.href = WA + '?text=' + encodeURIComponent(buildMessage()); }
  [nama, model, masalah].forEach(function (el) { el.addEventListener('input', update); });
  update();

  // Animasi scroll untuk pelayar tanpa CSS scroll-driven animation
  var supportsView = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!supportsView && !reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.et-rv, .et-rz').forEach(function (el) { io.observe(el); });
    var top = document.querySelector('.et-top');
    function onScroll() { top.classList.toggle('is-visible', window.scrollY > 400); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
