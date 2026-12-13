// JS simple : un seul fichier, chaque page utilise seulement ce dont elle a besoin.
// Menu mobile
var burger = document.getElementById('burger');
if (burger) {
  burger.addEventListener('click', function () {
    var m = document.getElementById('menu');
    var ouvert = m.classList.toggle('ouvert');
    this.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
  });
}

// Machine a ecrire (page Accueil)
(function () {
  var el = document.getElementById('typed');
  if (!el) return;
  var mots = ['Developpeur SLAM en formation', 'PHP, MySQL, JavaScript', 'La securite des la premiere ligne', 'Futur developpeur d\'applications'];
  var i = 0, j = 0, efface = false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = mots[0]; return; }
  function tick() {
    var mot = mots[i];
    el.textContent = mot.slice(0, j);
    if (!efface) { j++; if (j > mot.length) { efface = true; return setTimeout(tick, 1600); } }
    else { j--; if (j === 0) { efface = false; i = (i + 1) % mots.length; } }
    setTimeout(tick, efface ? 30 : 65);
  }
  tick();
})();

// Compteurs (page Accueil)
document.querySelectorAll('[data-count]').forEach(function (n) {
  var cible = +n.getAttribute('data-count'), v = 0;
  var t = setInterval(function () { v++; n.textContent = v; if (v >= cible) clearInterval(t); }, 260);
});

// Barres de competences (page Competences)
document.querySelectorAll('.skill').forEach(function (s) {
  s.querySelectorAll('.barre i').forEach(function (b) { b.style.width = b.getAttribute('data-w') + '%'; });
  s.querySelectorAll('output[data-val]').forEach(function (o) {
    var cible = +o.getAttribute('data-val'), v = 0;
    var t = setInterval(function () { v += 2; if (v >= cible) { v = cible; clearInterval(t); } o.textContent = v + '%'; }, 24);
  });
});

// Calculateur TTC (page Projets) : TTC = HT x 1,20
(function () {
  var out = document.getElementById('calcOut');
  if (!out) return;
  var chips = document.querySelectorAll('.calc .chip');
  function fmt(n) { return n.toFixed(2).replace('.', ',') + ' \u20ac'; }
  function afficher(ht) {
    var ttc = ht * 1.20;
    out.innerHTML = 'HT : ' + fmt(ht) + ' \u00b7 TVA (20 %) : ' + fmt(ttc - ht) + ' \u2192 <strong>TTC : ' + fmt(ttc) + '</strong>';
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      c.setAttribute('aria-pressed', 'true');
      afficher(+c.getAttribute('data-ht'));
    });
  });
  afficher(60);
})();

// Filtres veille (page Veille)
(function () {
  var btns = document.querySelectorAll('[data-filter]');
  if (!btns.length) return;
  var cartes = document.querySelectorAll('.v-carte');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      var f = b.getAttribute('data-filter');
      cartes.forEach(function (c) { c.classList.toggle('cache', f !== 'all' && c.getAttribute('data-cat') !== f); });
    });
  });
})();

// Toast + copie + formulaire (page Contact)
function toast(msg) {
  var t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('visible');
  setTimeout(function () { t.classList.remove('visible'); }, 2800);
}
var copyBtn = document.getElementById('copyBtn');
if (copyBtn) {
  copyBtn.addEventListener('click', function () {
    var txt = 'Saad-Eddine Elarchi \u2014 Etudiant BTS SIO 1re annee, option SLAM \u2014 Brive-la-Gaillarde \u2014 saadelarchi12@gmail.com \u2014 06 99 43 74 34 \u2014 Projet : TechSolutions (PHP / MySQL)';
    if (navigator.clipboard) { navigator.clipboard.writeText(txt).then(function () { toast('Fiche contact copiee'); }, function () { toast('Copie impossible sur cet appareil'); }); }
    else { toast('Copie impossible sur cet appareil'); }
  });
}
var contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var sujet = encodeURIComponent('[Portfolio] ' + f.sujet.value);
    var corps = encodeURIComponent('Nom : ' + f.nom.value + '\nE-mail : ' + f.email.value + '\n\n' + f.message.value);
    toast('Ouverture de votre messagerie\u2026');
    var a = document.createElement('a');
    a.href = 'mailto:saadelarchi12@gmail.com?subject=' + sujet + '&body=' + corps;
    document.body.appendChild(a); a.click(); a.remove();
  });
}
var topBtn = document.getElementById('topBtn');
if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
