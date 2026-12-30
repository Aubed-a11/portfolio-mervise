/* En-tête et pied de page communs à toutes les pages. */
(function () {
  var pages = [
    ['index.html', 'Accueil'], ['photographie.html', 'Photographie', 'photo'],
    ['marketing.html', 'Marketing et branding', 'marketing'], ['cv.html', 'CV'],
    ['a-propos.html', 'À propos'], ['distinctions.html', 'Distinctions'], ['contact.html', 'Contact']
  ];
  var here = location.pathname.split('/').pop() || 'index.html';
  var links = pages.map(function (p) {
    return '<a href="' + p[0] + '"' + (p[2] ? ' class="lien-' + p[2] + '"' : '') + (p[0] === here ? ' aria-current="page"' : '') + '>' + p[1] + '</a>';
  }).join('');
  var header = document.getElementById('site-header');
  if (header) header.innerHTML =
    '<div class="wrap bar">' +
      '<a class="marque" href="index.html"><span class="marque-nom">Mervise</span><span class="marque-sous">Kocou Jacques AMOUSSOU</span></a>' +
      '<button class="menu-btn" aria-expanded="false" aria-controls="menu">Menu</button>' +
      '<nav id="menu" class="menu">' + links + '</nav>' +
    '</div>';
  var footer = document.getElementById('site-footer');
  if (footer) footer.innerHTML =
    '<div class="wrap pied">' +
      '<div><p class="pied-nom">Kocou Jacques AMOUSSOU</p><p>Photographie, marketing et branding. Maroc.</p></div>' +
      '<div><p><a href="mailto:Jacquesamoussou8@gmail.com">Jacquesamoussou8@gmail.com</a></p><p><a href="https://wa.me/212600369992">+212 600 36 99 92</a></p></div>' +
      '<div><p><a href="https://www.instagram.com/mervise.pic/">Instagram : Mervise.Pic</a></p><p>© ' + new Date().getFullYear() + ' Mervise Photographie</p></div>' +
    '</div>';
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  if (btn) btn.addEventListener('click', function () {
    var open = menu.classList.toggle('ouvert'); btn.setAttribute('aria-expanded', open);
  });
  /* Une photo absente laisse un emplacement sobre avec sa légende, en attendant le fichier. */
  document.querySelectorAll('img[data-photo]').forEach(function (img) {
    function vide() { img.closest('figure').classList.add('vide'); }
    if (img.complete && img.naturalWidth === 0) vide(); else img.addEventListener('error', vide);
  });
})();
