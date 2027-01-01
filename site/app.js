// ====== DARK MODE ======
const html = document.documentElement;
const themeBtn = document.getElementById('theme-btn');
const sunIcon  = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');

function setTheme(dark) {
  html.classList.toggle('dark', dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  sunIcon.classList.toggle('hidden', !dark);
  moonIcon.classList.toggle('hidden', dark);
}

// Init theme
setTheme(localStorage.getItem('theme') === 'dark');
themeBtn.addEventListener('click', () => setTheme(!html.classList.contains('dark')));

// ====== MOBILE SIDEBAR ======
const sidebar  = document.getElementById('sidebar');
const overlay  = document.getElementById('overlay');
const menuBtn  = document.getElementById('menu-btn');

function closeSidebar() {
  sidebar.classList.add('-translate-x-full');
  overlay.classList.add('hidden');
}
function openSidebar() {
  sidebar.classList.remove('-translate-x-full');
  overlay.classList.remove('hidden');
}
menuBtn.addEventListener('click', () => {
  sidebar.classList.contains('-translate-x-full') ? openSidebar() : closeSidebar();
});

// ====== READING PROGRESS ======
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
});

// ====== BACK TO TOP ======
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('hidden', window.scrollY < 300);
});
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

// ====== ACTIVE NAV LINK ======
const sections  = document.querySelectorAll('section[id], section#intro, section#cours, section#revision, section#glossaire, section#pdf-viewer');
const navLinks  = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }
  });
}, { rootMargin: '-20% 0px -70% 0px' });

document.querySelectorAll('section[id]').forEach(s => observer.observe(s));

// Close mobile sidebar when nav link clicked
navLinks.forEach(link => link.addEventListener('click', () => {
  if (window.innerWidth < 1024) closeSidebar();
}));

// ====== SEARCH ======
const searchInput   = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

const searchData = [
  { id: 'ex1',  title: 'Exercice 01 – Identificateurs valides', keywords: 'identifiant nom variable règle tiret espace chiffre mot réservé' },
  { id: 'ex2',  title: 'Exercice 02 – Variables et constantes', keywords: 'variable constante type entier réel chaîne booléen' },
  { id: 'ex3',  title: 'Exercice 03 – Traçage A, B, C, D', keywords: 'trace tableau div mod affectation' },
  { id: 'ex4',  title: 'Exercice 04 – Instruction Ecrire', keywords: 'ecrire affichage texte valeur guillemets concaténation' },
  { id: 'ex5',  title: 'Exercice 05 – Expressions arithmétiques et logiques', keywords: 'expression arithmétique logique ET OU NON div mod réel entier booléen' },
  { id: 'ex6',  title: 'Exercice 06 – Exécution algorithme A, B, C', keywords: 'exécution algorithme trace valeur' },
  { id: 'ex7',  title: 'Exercice 07 – Affichage algorithme', keywords: 'affiche e1 e2 r1 division réelle' },
  { id: 'ex8',  title: 'Exercice 08 – Message bienvenue', keywords: 'bienvenue message ecrire deux lignes' },
  { id: 'ex9',  title: 'Exercice 09 – Salutation prénom', keywords: 'prénom lire salutation bonjour bienvenu' },
  { id: 'ex10', title: 'Exercice 10 – Opérations sur deux entiers', keywords: 'somme différence produit division entière reste mod' },
  { id: 'ex11', title: 'Exercice 11 – Permutation de deux variables', keywords: 'permutation échange temp variable temporaire' },
  { id: 'ex12', title: 'Exercice 12 – Périmètre cercle', keywords: 'cercle périmètre rayon PI constante 3.14159' },
  { id: 'ex13', title: 'Exercice 13 – Chiffres d\'un nombre', keywords: 'centaines dizaines unités chiffre nombre div mod' },
  { id: 'ex14', title: 'Exercice 14 – Conversion secondes', keywords: 'secondes heures minutes conversion durée temps' },
  { id: 'ex15', title: 'Exercice 15 – Consommation électrique', keywords: 'électricité kWh TVA HT TTC compteur index' },
  { id: 'ex16', title: 'Exercice 16 – Traçage i, s, p', keywords: 'trace i s p valeur initiale boucle' },
  { id: 'cours', title: 'Cours théorique', keywords: 'cours théorie identificateur type variable constante opérateur' },
  { id: 'revision', title: 'Révision générale', keywords: 'révision résumé formule erreur examen' },
  { id: 'glossaire', title: 'Glossaire', keywords: 'glossaire définition terme vocabulaire' },
  { id: 'pdf-viewer', title: 'Document original PDF', keywords: 'pdf document original télécharger' },
];

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (q.length < 2) { searchResults.classList.add('hidden'); return; }
  const hits = searchData.filter(d =>
    d.title.toLowerCase().includes(q) || d.keywords.includes(q)
  ).slice(0, 6);
  if (hits.length === 0) { searchResults.classList.add('hidden'); return; }
  searchResults.innerHTML = hits.map(h =>
    `<a href="#${h.id}" class="block px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-100 dark:border-gray-700 last:border-0 text-gray-800 dark:text-gray-200" onclick="closeSearch()">${h.title}</a>`
  ).join('');
  searchResults.classList.remove('hidden');
});

function closeSearch() { searchResults.classList.add('hidden'); searchInput.value = ''; }
document.addEventListener('click', e => {
  if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) closeSearch();
});
