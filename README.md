# TD1 Algorithmique – Correction complète

**Université Moulay Ismail** | Faculté d'Économie et de Gestion – Errachidia  
**Filière :** Licence d'Excellence IAG – Semestre 5  
**Module :** Initiation à l'algorithmique et à la programmation en C  
**Professeur :** Mohamed Aghroud | **Étudiant :** Ayoub Aguezar | **Année :** 2026/2027

---

## 📄 Visionneuse PDF intégrée

> GitHub ne supporte pas les iframes dans les README. Le fichier **`preview.html`** à la racine du projet est une visionneuse PDF complète — clonez le repo et ouvrez-le localement, ou utilisez le lien GitHub Pages ci-dessous.

### ▶️ Ouvrir la visionneuse

```bash
# Cloner puis lancer un serveur local
git clone https://github.com/Ayoub-glitsh/Correction-TD1-Algorithmique.git
cd Correction-TD1-Algorithmique
python3 -m http.server 8080
# Ouvrir → http://localhost:8080/preview.html
```

**Ou directement en ligne (GitHub Pages) :**

[![Visionneuse PDF](https://img.shields.io/badge/📄%20Visionneuse%20PDF%20scrollable-Ouvrir%20preview.html-1e3a5f?style=for-the-badge)](https://ayoub-glitsh.github.io/Correction-TD1-Algorithmique/preview.html)

[![Documentation](https://img.shields.io/badge/📚%20Documentation%20complète-16%20exercices-d4a017?style=for-the-badge)](https://ayoub-glitsh.github.io/Correction-TD1-Algorithmique/site/)

### Fonctionnalités de la visionneuse (`preview.html`)

| Fonctionnalité | Détail |
|----------------|--------|
| 📜 Scroll vertical | Toutes les 23 pages rendues et scrollables |
| 🔍 Zoom + / − | Boutons de zoom avec re-rendu |
| ↔ Fit width | Adapte automatiquement à la largeur |
| 📊 Barre de progression | Indique l'avancement dans le document |
| ⬇ Téléchargement | Bouton de téléchargement direct |
| 🌙 Thème sombre | Interface dark complète |

---

## Description

Ce projet est un **site de documentation académique** qui présente la correction complète du TD 1 d'algorithmique. Il couvre les 16 exercices du document original en les structurant de façon pédagogique avec :

- Énoncé original de chaque exercice
- Tableaux de traçage pas à pas
- Algorithmes en pseudocode
- Traductions en langage C
- Cours théorique (types, opérateurs, structure d'algorithme)
- Révision générale et glossaire
- Visionneuse PDF intégrée du document original

## Contenu des exercices

| # | Thème |
|---|-------|
| 01 | Validation des identificateurs |
| 02 | Variables, constantes et types de données |
| 03 | Traçage des variables A, B, C, D |
| 04 | Instruction Ecrire et concaténation |
| 05 | Expressions arithmétiques, de comparaison et logiques |
| 06 | Exécution d'un algorithme (A, B, C) |
| 07 | Affichage d'un algorithme |
| 08 | Affichage d'un message de bienvenue |
| 09 | Lecture du prénom et salutation personnalisée |
| 10 | Calcul somme, différence, produit, divisions et reste |
| 11 | Permutation de deux variables entières |
| 12 | Calcul du périmètre d'un cercle (constante PI) |
| 13 | Extraction des centaines, dizaines et unités |
| 14 | Conversion de secondes en heures:minutes:secondes |
| 15 | Calcul de consommation électrique (HT, TVA, TTC) |
| 16 | Traçage des variables i, s, p |

## Technologies utilisées

- **HTML5** pur (aucun framework)
- **CSS** personnalisé + **Tailwind CSS** via CDN
- **JavaScript** vanilla
- Police **Inter** + **JetBrains Mono** (Google Fonts)

## Lancer le site localement

### Option 1 – Ouvrir directement dans le navigateur

```bash
# Depuis le dossier du projet
xdg-open site/index.html
```

### Option 2 – Serveur local (recommandé pour le PDF)

```bash
cd site
python3 -m http.server 8080
# Puis ouvrir http://localhost:8080
```

### Option 3 – VS Code Live Server

Installer l'extension **Live Server**, clic droit sur `site/index.html` → *Open with Live Server*.

> **Note :** Le PDF est servi depuis `site/assets/correction-td1.pdf`. Si vous ouvrez `index.html` directement via `file://`, certains navigateurs peuvent bloquer l'iframe PDF. Utilisez un serveur local dans ce cas.

## Structure du projet

```
Correction-TD1-Algorithmique/
├── site/
│   ├── index.html          ← Page principale (toute la documentation)
│   ├── style.css           ← Styles personnalisés
│   ├── app.js              ← JavaScript (dark mode, navigation, recherche)
│   └── assets/
│       └── correction-td1.pdf  ← Document PDF original
├── Correction_TD1_Algorithmique_Ayoub_Aguezar_2026-2027.pdf
└── README.md
```

## Fonctionnalités

- ✅ Navigation latérale persistante avec surlignage de la section active
- ✅ Mode sombre / clair avec persistance (localStorage)
- ✅ Barre de progression de lecture
- ✅ Recherche dans la documentation
- ✅ Bouton retour en haut
- ✅ PDF intégré avec iframe + boutons ouvrir/télécharger
- ✅ Design responsive (mobile / tablette / bureau)
- ✅ Tableaux de traçage complets pour tous les exercices
- ✅ Code C pour chaque algorithme

## Déploiement GitHub Pages

1. Pusher le dossier `site/` à la racine d'un dépôt GitHub
2. Dans *Settings → Pages* → Source : **Deploy from branch** → branche `main`, dossier `/site`
3. Le site sera accessible à `https://USERNAME.github.io/REPO_NAME/`

---

*Documentation générée pour un usage académique – IAG S5 2026/2027*
