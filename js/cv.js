/* Affiche le CV à partir de js/cv-data.js. */
(function () {
  var d = window.CV, el = document.getElementById('cv');
  if (!d || !el) return;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function liste(a) { return '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function lignes(a) {
    return a.map(function (x) {
      return '<div class="cv-ligne"><div class="cv-date">' + esc(x.dates) + '</div><div><h4>' + esc(x.titre) + '</h4><p class="cv-lieu">' + esc(x.lieu) + '</p>' +
        (x.missions && x.missions.length ? liste(x.missions) : '') + '</div></div>';
    }).join('');
  }
  function niveaux(a) { return '<dl class="cv-niv">' + a.map(function (x) { return '<dt>' + esc(x.nom) + '</dt><dd>' + esc(x.niveau) + '</dd>'; }).join('') + '</dl>'; }
  el.innerHTML =
    '<header class="cv-tete"><div><h2>' + esc(d.nom) + '</h2><p class="cv-titre">' + esc(d.titre) + '</p></div>' +
      '<p class="cv-contact">' + d.contact.map(esc).join('<br>') + '</p></header>' +
    '<p class="cv-profil justifie">' + esc(d.profil) + '</p>' +
    '<div class="cv-corps"><div>' +
      '<h3>Formation</h3>' + lignes(d.formation) +
      '<h3>Expériences</h3>' + lignes(d.experiences) +
    '</div><aside>' +
      '<h3>Compétences</h3>' + liste(d.competences) +
      '<h3>Logiciels</h3>' + niveaux(d.outils) +
      '<h3>Langues</h3>' + niveaux(d.langues) +
      '<h3>Certificats</h3>' + liste(d.certificats) +
      '<h3>Engagements</h3>' + liste(d.engagements) +
    '</aside></div>';
  var b = document.getElementById('imprimer');
  if (b) b.addEventListener('click', function () { window.print(); });
})();
