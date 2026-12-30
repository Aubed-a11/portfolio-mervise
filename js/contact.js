/* Le formulaire prépare un message WhatsApp ou un e-mail : aucun serveur n'est nécessaire. */
(function () {
  var f = document.getElementById('form-contact');
  function texte() {
    var d = new FormData(f);
    return 'Bonjour, je suis ' + d.get('nom') + '.\nDemande : ' + d.get('objet') +
      (d.get('date') ? '\nDate : ' + d.get('date') : '') + '\n\n' + d.get('message');
  }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    window.open('https://wa.me/212600369992?text=' + encodeURIComponent(texte()), '_blank');
  });
  document.getElementById('par-mail').addEventListener('click', function () {
    if (!f.reportValidity()) return;
    var d = new FormData(f);
    location.href = 'mailto:Jacquesamoussou8@gmail.com?subject=' + encodeURIComponent(d.get('objet') + ' : ' + d.get('nom')) + '&body=' + encodeURIComponent(texte());
  });
})();
