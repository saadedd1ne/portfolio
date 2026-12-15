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

// Barres de competences : le pourcentage monte quand la carte devient visible
function animerSkill(s) {
  var barre = s.querySelector('.barre i');
  var sortie = s.querySelector('output[data-val]');
  if (!barre || !sortie) return;
  var cible = +sortie.getAttribute('data-val');
  var debut = null, duree = 1400;
  function etape(temps) {
    if (!debut) debut = temps;
    var avancement = Math.min((temps - debut) / duree, 1);
    var doux = 1 - Math.pow(1 - avancement, 3); // ralentit a la fin
    var valeur = Math.round(cible * doux);
    sortie.textContent = valeur + '%';
    barre.style.width = valeur + '%';
    if (avancement < 1) requestAnimationFrame(etape);
  }
  requestAnimationFrame(etape);
}
var observateurSkills = new IntersectionObserver(function (entrees) {
  entrees.forEach(function (e) {
    if (e.isIntersecting) { animerSkill(e.target); observateurSkills.unobserve(e.target); }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.skill').forEach(function (s) { observateurSkills.observe(s); });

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
    var txt = 'Saad-Eddine Elarchi \u2014 Etudiant BTS SIO 1re annee, option SISR \u2014 Brive-la-Gaillarde \u2014 saadelarchi12@gmail.com \u2014 06 99 43 74 34 \u2014 Projet : TechSolutions (PHP / MySQL)';
    if (navigator.clipboard) { navigator.clipboard.writeText(txt).then(function () { toast('Fiche contact copiee'); }, function () { toast('Copie impossible sur cet appareil'); }); }
    else { toast('Copie impossible sur cet appareil'); }
  });
}
var contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = contactForm.querySelector('button[type="submit"]');
    btn.disabled = true; btn.textContent = 'Envoi en cours…';
    fetch('https://api.web3forms.com/submit', { method: 'POST', body: new FormData(contactForm) })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.success) { toast('Message envoyé, merci !'); contactForm.reset(); }
        else { toast("Échec de l'envoi, réessayez."); }
      })
      .catch(function () { toast("Échec de l'envoi, réessayez."); })
      .finally(function () { btn.disabled = false; btn.textContent = 'Envoyer le message →'; });
  });
}
var topBtn = document.getElementById('topBtn');
if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

// Animations : machine a ecrire sous le nom + apparition au defilement
(function () {
  var moinsAnimation = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 0) Animation du nom : on decoupe chaque ligne en lettres.
  // Chaque lettre recoit un petit retard (--d), donc la vague avance.
  if (!moinsAnimation) {
    document.querySelectorAll('.nom .ligne').forEach(function (ligne) {
      var texte = ligne.textContent;
      ligne.textContent = '';
      texte.split('').forEach(function (caractere, i) {
        var s = document.createElement('span');
        s.className = 'lettre';
        s.textContent = caractere === ' ' ? '\u00a0' : caractere;
        s.style.setProperty('--d', (i * 0.05) + 's');
        ligne.appendChild(s);
      });
    });
  }

  // 1) Machine a ecrire : on ecrit une phrase, on efface, on passe a la suivante
  var typed = document.getElementById('typed');
  if (typed && !moinsAnimation) {
    var phrases = [
      'Réseaux · Systèmes · Sécurité',
      'BTS SIO option SISR en formation',
      'Windows · Linux · Infrastructure',
      'Protéger et administrer un réseau'
    ];
    var p = 0, lettre = phrases[0].length, efface = true;
    function taper() {
      var phrase = phrases[p];
      if (efface) {
        lettre--;
        typed.textContent = phrase.slice(0, lettre);
        if (lettre === 0) { efface = false; p = (p + 1) % phrases.length; setTimeout(taper, 350); return; }
        setTimeout(taper, 35);
      } else {
        lettre++;
        typed.textContent = phrase.slice(0, lettre);
        if (lettre === phrase.length) { efface = true; setTimeout(taper, 1800); return; }
        setTimeout(taper, 65);
      }
    }
    setTimeout(taper, 1800);
  }

  // 2) Apparition au defilement : quand un bloc .reveal devient visible,
  // on lui ajoute .visible et le CSS fait le reste.
  // Sans JS (ou avec moins d'animations), tout reste visible.
  var blocs = document.querySelectorAll('.reveal');
  if (!blocs.length || moinsAnimation || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-anim');
  var observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); observateur.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  blocs.forEach(function (b) { observateur.observe(b); });
})();
