/* Bakery's : formulaire de contact de la page « Nous voir ».
   Hors de wixsite.com, aucun formulaire Wix n'envoie quoi que ce soit.
   Comme pour la newsletter, l'envoi ouvre WhatsApp avec un message prêt
   à partir vers Bakery's : le visiteur n'a plus qu'à appuyer sur Envoyer. */
(function () {
  var BAKERYS_WHATSAPP = '2250103561604'; // +225 01 03 56 16 04

  var form = document.getElementById('bk-contact');
  if (!form) return;
  var status = form.querySelector('.bk-voir__status');

  function val(name) {
    return (form.elements[name].value || '').trim();
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    var lines = ['Bonjour Bakery’s ! Je suis ' + val('prenom') + ' ' + val('nom') + '.'];
    if (val('message')) lines.push('', val('message'));
    lines.push('', 'E-mail : ' + val('email'));
    if (val('tel')) lines.push('Tél. : ' + val('tel'));

    window.open('https://wa.me/' + BAKERYS_WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');

    if (status) status.textContent = 'Merci ! Envoyez le message qui vient de s’ouvrir dans WhatsApp pour nous l’adresser.';
  });
})();
