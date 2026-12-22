(function () {
  var button = document.querySelector('button[aria-label="Menu"][aria-haspopup="dialog"]');
  if (!button) return;

  var dialog = document.createElement('dialog');
  dialog.id = 'bk-mobile-menu';
  dialog.className = 'bk-mobile-menu';
  dialog.setAttribute('aria-label', 'Menu principal');
  dialog.innerHTML =
    '<div class="bk-mobile-menu__panel">' +
      '<div class="bk-mobile-menu__top">' +
        '<p class="bk-mobile-menu__brand"><img src="img/logo-bakerys.png" alt="" width="48" height="48">Bakery’s</p>' +
        '<button class="bk-mobile-menu__close" type="button" aria-label="Fermer le menu">×</button>' +
      '</div>' +
      '<nav class="bk-mobile-menu__links" aria-label="Menu principal">' +
        '<a href="index.html">Accueil</a>' +
        '<a href="histoire.html">L’histoire</a>' +
        '<a href="carte.html">La carte</a>' +
        '<a href="voir.html">Nous voir</a>' +
      '</nav>' +
    '</div>';
  document.body.appendChild(dialog);

  var closeButton = dialog.querySelector('.bk-mobile-menu__close');
  button.setAttribute('aria-controls', dialog.id);
  button.setAttribute('aria-expanded', 'false');

  button.addEventListener('click', function (event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!dialog.open) dialog.showModal();
    button.setAttribute('aria-expanded', 'true');
    closeButton.focus();
  }, true);

  closeButton.addEventListener('click', function () {
    dialog.close();
  });

  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', function () {
    button.setAttribute('aria-expanded', 'false');
    button.focus();
  });
})();
