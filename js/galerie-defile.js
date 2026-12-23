/* Bakery's : galerie de l'accueil, cases qui font défiler plusieurs photos
   (voir css/galerie.css). Ce script choisit la case qui défile en lui donnant
   la classe .bk-actif :
   - avec une souris : la case sous le curseur, tant qu'il y est ;
   - sur écran tactile : la case visible dans la galerie (au moins 60 % à
     l'écran), ou celle qu'on vient de toucher. Une seule case à la fois. */
(function () {
  var cases = [].slice.call(document.querySelectorAll(
    '#comp-mkdxy49l .scroller > .wixui-gallery__container > .wixui-gallery__item'
  )).filter(function (c) { return c.querySelector('.bk-defile'); });
  if (!cases.length) return;

  function activer(c) {
    cases.forEach(function (x) { x.classList.toggle('bk-actif', x === c); });
  }
  function desactiver(c) { c.classList.remove('bk-actif'); }

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cases.forEach(function (c) {
      c.addEventListener('mouseenter', function () { activer(c); });
      c.addEventListener('mouseleave', function () { desactiver(c); });
    });
    return;
  }

  // Écran tactile
  cases.forEach(function (c) {
    c.addEventListener('touchstart', function () { activer(c); }, { passive: true });
  });
  if ('IntersectionObserver' in window) {
    var visibles = new Map();
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) { visibles.set(e.target, e.intersectionRatio); });
      var meilleure = null, ratio = 0.6;
      visibles.forEach(function (r, c) { if (r >= ratio) { meilleure = c; ratio = r; } });
      if (meilleure) activer(meilleure);
      else cases.forEach(desactiver);
    }, { threshold: [0, 0.6, 0.8, 1] });
    cases.forEach(function (c) { obs.observe(c); });
  }
})();
