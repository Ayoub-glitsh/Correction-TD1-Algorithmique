# TD1 Algorithmique – Correction complète

**Université Moulay Ismail** | Faculté d'Économie et de Gestion – Errachidia  
**Filière :** Licence d'Excellence IAG – Semestre 5  
**Module :** Initiation à l'algorithmique et à la programmation en C  
**Professeur :** Mohamed Aghroud | **Étudiant :** Ayoub Aguezar | **Année :** 2026/2027

---

## 📄 Document original – Voir le PDF

> Cliquez sur le bouton ci-dessous pour ouvrir et scroller le PDF directement dans votre navigateur :

[![Voir le PDF](https://img.shields.io/badge/📄%20Ouvrir%20le%20PDF-Correction%20TD1%20Algorithmique-1e3a5f?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](https://raw.githubusercontent.com/Ayoub-glitsh/Correction-TD1-Algorithmique/main/Correction_TD1_Algorithmique_Ayoub_Aguezar_2026-2027.pdf)

[![Voir avec Google Docs Viewer](https://img.shields.io/badge/🌐%20Visionner%20en%20ligne-Google%20Docs%20Viewer-d4a017?style=for-the-badge&logo=googledrive&logoColor=white)](https://docs.google.com/viewer?url=https://raw.githubusercontent.com/Ayoub-glitsh/Correction-TD1-Algorithmique/main/Correction_TD1_Algorithmique_Ayoub_Aguezar_2026-2027.pdf)

<details>
<summary>📖 <strong>Aperçu du document (cliquez pour afficher)</strong></summary>

<br/>

| Page | Contenu |
|------|---------|
| 1 | Page de garde – Université Moulay Ismail, IAG S5 |
| 2 | Exercice 1 – Identificateurs valides |
| 3 | Exercice 2 – Variables et types |
| 4 | Exercices 3, 4 – Traçage A/B/C/D, instruction Ecrire |
| 5 | Exercice 5 – Expressions arithmétiques et logiques |
| 6 | Exercice 6 – Exécution d'algorithme |
| 7 | Exercice 7 – Affichage |
| 8–9 | Exercice 8 – Message de bienvenue (manuscrit) |
| 10–11 | Exercice 9 – Salutation prénom (manuscrit) |
| 12–13 | Exercice 10 – Opérations a, b (manuscrit) |
| 14–15 | Exercice 11 – Permutation (manuscrit) |
| 16–17 | Exercice 12 – Périmètre cercle (manuscrit) |
| 18–19 | Exercice 13 – Chiffres d'un nombre (manuscrit) |
| 20–21 | Exercice 14 – Conversion secondes (manuscrit) |
| 22–23 | Exercices 15–16 – Électricité, traçage i/s/p |

> 💡 **Astuce :** Le bouton **"Visionner en ligne"** ouvre le PDF dans Google Docs Viewer, ce qui permet de le lire, scroller et zoomer directement dans le navigateur sans téléchargement.

</details>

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
