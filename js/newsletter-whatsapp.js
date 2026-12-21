/* Bakery's : inscription à la newsletter par WhatsApp.
   Hors de wixsite.com, le formulaire Wix n'envoie rien. Au clic sur « S’abonner »,
   on ouvre WhatsApp avec un message prêt à envoyer à Bakery's : le visiteur
   n'a plus qu'à appuyer sur Envoyer, et Bakery's reçoit son numéro. */
(function () {
  var BAKERYS_WHATSAPP = '2250702575532'; // 07 02 57 55 32, indicatif Côte d'Ivoire

  var input = document.querySelector('footer form input[type="tel"]');
  if (!input) return;
  var form = input.form;
  var checkbox = form.querySelector('input[type="checkbox"]');
  var button = form.querySelector('[data-hook="submit-button"]');
  var status = form.querySelector('[role="status"] > div');

  input.addEventListener('input', function () { input.setCustomValidity(''); });

  // Case à cocher : sans le script Wix, la coche ne s'affiche pas. On reprend
  // la classe d'état prévue par le CSS Wix et on dessine la coche.
  if (checkbox) {
    var box = checkbox.closest('[data-hook="checkbox-wrapper"].sOnRGre') || checkbox.closest('.sOnRGre');
    var inner = checkbox.closest('[data-checked]');
    var icon = form.querySelector('[data-hook="icon-wrapper"]');
    checkbox.addEventListener('change', function () {
      checkbox.setCustomValidity('');
      var on = checkbox.checked;
      if (box) box.classList.toggle('o__8ldRcF--checked', on);
      if (inner) inner.setAttribute('data-checked', on ? 'true' : 'false');
      if (icon) icon.innerHTML = on
        ? '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M0 0h16v16H0z"></path>'
          + '<path d="M4 8.2l2.6 2.6L12 5.4" style="fill:none;stroke:#FFEAB7;stroke-width:1.8"></path></svg>'
        : '';
    });
  }

  function subscribe(event) {
    event.preventDefault();
    event.stopImmediatePropagation();

    var number = input.value.trim();
    var digits = number.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      input.setCustomValidity('Entrez votre numéro WhatsApp, par exemple 07 00 00 00 00.');
      input.reportValidity();
      return;
    }
    if (checkbox && !checkbox.checked) {
      checkbox.setCustomValidity('Cochez la case pour recevoir la newsletter.');
      checkbox.reportValidity();
      return;
    }

    var message = 'Bonjour Bakery’s ! Je souhaite recevoir la newsletter sur WhatsApp. Mon numéro : ' + number;
    window.open('https://wa.me/' + BAKERYS_WHATSAPP + '?text=' + encodeURIComponent(message), '_blank', 'noopener');

    if (status) {
      status.textContent = 'Merci ! Envoyez le message qui vient de s’ouvrir dans WhatsApp pour confirmer votre inscription.';
      status.style.opacity = '1';
    }
  }

  if (button) button.addEventListener('click', subscribe, true);
  form.addEventListener('submit', subscribe, true); // touche Entrée dans le champ
})();
