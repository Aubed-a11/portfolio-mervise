/* Filtre des événements et visionneuse simple (sans animation). */
(function () {
  var boutons = document.querySelectorAll('.filtres button');
  var figures = document.querySelectorAll('#galerie figure');
  boutons.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filtre');
      boutons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      figures.forEach(function (fig) { fig.hidden = !(f === 'tous' || fig.getAttribute('data-cat') === f); });
    });
  });
  var v = document.getElementById('visionneuse'), vimg = v.querySelector('img'), vtxt = v.querySelector('p');
  figures.forEach(function (fig) {
    var img = fig.querySelector('img');
    fig.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    fig.addEventListener('click', function () {
      if (fig.classList.contains('vide') || fig.getAttribute('data-cat') === 'mariage') return;
      vimg.src = img.src; vimg.alt = img.alt;
      vtxt.textContent = fig.querySelector('figcaption b').textContent;
      v.classList.add('ouverte');
    });
  });
  function fermer() { v.classList.remove('ouverte'); }
  document.getElementById('fermer').addEventListener('click', fermer);
  v.addEventListener('click', function (e) { if (e.target === v) fermer(); });
  v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermer(); });
})();
