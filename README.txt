================================================================================
                     PLATEFORME DATASECURE - FRONT-END
================================================================================

 CONTEXTE DU PROJET
================================================================================
DataSecure est une startup spécialisée dans la protection et la gestion des
données pour les petites et moyennes entreprises. Pour renforcer sa présence
numérique et offrir un meilleur suivi à ses clients, DataSecure souhaite mettre
en place une plateforme front-end composée :

• Une vitrine publique moderne pour présenter l'entreprise, ses services et sa
  localisation
• Un espace client privé (Dashboard) accessible uniquement après authentification
• Des outils permettant de visualiser des indicateurs de sécurité (KPI) à l'aide
  de graphiques Chart.js

 ÉQUIPE DE DÉVELOPPEMENT
================================================================================
Groupe : DSTeam - L1 IRT Groupe 2
Membres (4) :

1. Josias AMOUSSOU - L1 IRT
2. Moufid YNOUSSA - L1 IRT  
3. LITCHOU-AGBO Mery - L1 IRT
4. DOUNWIROU BA Merveille - L1 IRT

*Note : Remplacer par les noms réels des membres du groupe*

 RÉPARTITION DES TÂCHES
================================================================================
Membre 1 : Josias AMOUSSOU
• Landing Page (index.html) - Sections 1 à 8
• Intégration de la carte Google Maps
• Effets JavaScript (scroll fluide, bouton retour en haut)
• Responsivité de la landing page

Membre 2 : Moufid YNOUSSA
• Page de Connexion (login.html)
• Validation JavaScript des identifiants (esgis@gmail.com / demo)
• Redirection vers le dashboard
• Gestion du thème sombre/clair

Membre 3 : LITCHOU-AGBO Mery
• Page d'Inscription (register.html)
• Validations avancées avec expressions régulières
• Validation du mot de passe (8+ caractères avec caractère spécial)
• Validation des champs nom/prénom (lettres seulement)

Membre 4 : DOUNWIROU BA Merveille
• Dashboard (dashboard.html) avec interface type DeepSeek
• Intégration Chart.js (3 graphiques minimum)
• Pages internes du dashboard (5 vues)
• Page d'alerte de sécurité (security-alert.html)

Tous les membres :
• Tests de responsivité sur mobile/tablet/desktop
• Revue de code et corrections
• Documentation README

📁 STRUCTURE DU PROJET
================================================================================
DataSecure_DSTeam-L1-IRT-G2/
├── 📁 assets/
│   ├── 📁 css/
│   │   ├── alert.css          # Styles pour la page d'alerte
│   │   ├── dashboard.css      # Styles pour le dashboard
│   │   ├── login.css          # Styles pour la page de connexion
│   │   ├── register.css       # Styles pour la page d'inscription
│   │   └── style.css          # Styles généraux + landing page
│   │
│   ├── 📁 images/
│   │   ├── Avocat.webp        # Image cas d'usage avocats
│   │   ├── confianceSerenite.png
│   │   ├── dataseculogo.png   # Logo DataSecure
│   │   ├── dataseculogoB.png  # Logo alternative
│   │   ├── datasecurebat.jpg  # Image bureau DataSecure
│   │   ├── DS.jpeg           # Image hero
│   │   ├── DSB.png           # Logo footer
│   │   ├── ecole.webp        # Image cas d'usage éducation
│   │   ├── Josias.jpg        # Photo équipe
│   │   ├── Merry.jpg         # Photo équipe
│   │   ├── Merveille.jpg     # Photo équipe
│   │   ├── Moufid.jpg        # Photo équipe
│   │   ├── Santé.png         # Image cas d'usage santé
│   │   ├── SecuPrio.jpeg     # Image sécurité priorité
│   │   └── SecuPrio.png      # Image sécurité priorité
│   │
│   └── 📁 js/
│       ├── alert.js           # JavaScript pour la page d'alerte
│       ├── crud.js            # Fonctions CRUD (si nécessaires)
│       ├── dashboard.js       # JavaScript pour le dashboard
│       ├── localStorage.js    # Gestion du localStorage
│       ├── login.js           # Validation connexion
│       ├── register.js        # Validation inscription
│       └── script.js          # JavaScript global
│
├── dashboard.html             # Dashboard client
├── index.html                 # Landing Page (page d'accueil)
├── login.html                 # Page de connexion
├── mention-legal.html         # Mentions légales
├── README.txt                 # Ce fichier
├── register.html              # Page d'inscription
└── security-alert.html        # Page d'alerte de sécurité

 INSTRUCTIONS DE TEST
================================================================================

1. LANDING PAGE (index.html)
----------------------------------------------------------------
• Ouvrir directement index.html dans un navigateur
• Vérifier que toutes les sections sont présentes (8 sections)
• Tester la navigation interne via le menu
• Vérifier l'affichage de la carte Google Maps
• Tester la responsivité (mobile, tablette, desktop)
• Tester le bouton "Retour en haut" qui apparaît au scroll

2. PAGE DE CONNEXION (login.html)
----------------------------------------------------------------
IDENTIFIANTS DE TEST OBLIGATOIRES :
• Email : esgis@gmail.com
• Mot de passe : demo

TESTS À EFFECTUER :
• Tentative avec identifiants corrects → redirection vers dashboard.html
• Tentative avec identifiants incorrects → message d'erreur
• Test du bouton "Afficher/Masquer le mot de passe"
• Test du thème sombre/clair (bouton en haut à droite)
• Vérifier la validation du format email
• Test de la case "Se souvenir de moi"

3. PAGE D'INSCRIPTION (register.html)
----------------------------------------------------------------
VALIDATIONS À TESTER :
• Nom/Prénom : uniquement des lettres (pas de chiffres)
• Mot de passe : minimum 8 caractères avec 1 caractère spécial (!@#$%^&*)
• Confirmation mot de passe : doit être identique au mot de passe
• Email : format valide requis
• Tous les champs sont obligatoires
• Case "Conditions d'utilisation" doit être cochée

TESTS RECOMMANDÉS :
• Tester avec un nom contenant un chiffre → erreur
• Tester avec mot de passe de 7 caractères → erreur
• Tester avec mot de passe sans caractère spécial → erreur
• Tester avec confirmation différente → erreur
• Tester sans cocher les conditions → erreur

4. DASHBOARD (dashboard.html)
----------------------------------------------------------------
ACCÈS :
• Se connecter via login.html avec esgis@gmail.com / demo
• Redirection automatique vers dashboard.html

FONCTIONNALITÉS À TESTER :
• Sidebar : s'ouvre/ferme sur mobile via bouton en haut à gauche
• Navigation entre les 5 vues principales :
  1. Vue d'ensemble (par défaut)
  2. Utilisateurs (tableau)
  3. Clients inscrits (cartes)
  4. Annonces (liste)
  5. Statistiques (graphiques + activité)
• Graphiques Chart.js (3 graphiques fonctionnels)
• Thème sombre/clair fonctionnel
• Responsivité complète

5. PAGE D'ALERTE DE SÉCURITÉ (security-alert.html)
----------------------------------------------------------------
FONCTIONNALITÉS À TESTER :
• Affichage de la date/heure actuelle en temps réel
• Liste de 5 recommandations de sécurité
• Bouton "Retour au Dashboard" fonctionnel
• Bouton "Retour à l'accueil" fonctionnel
• Bouton "Imprimer l'alerte" (ouvre la boîte d'impression)
• Design d'alerte avec fond rouge/orange
• Responsivité

 TECHNOLOGIES UTILISÉES
================================================================================
• HTML5 : Structure des pages
• CSS3 : Styles avec Tailwind CSS (CDN)
• JavaScript : Logique client et validations
• Chart.js : Graphiques pour le dashboard
• Font Awesome : Icônes
• Google Fonts (Inter) : Typographie
• Google Maps : Carte de localisation

 FONCTIONNALITÉS IMPLÉMENTÉES
================================================================================
✔ Landing Page complète avec 8 sections
✔ Carte de localisation Google Maps
✔ Navigation interne fluide
✔ Page de connexion avec validation stricte
✔ Page d'inscription avec validations regex
✔ Dashboard multi-vues avec Chart.js
✔ Page d'alerte de sécurité avec date/heure dynamique
✔ Thème sombre/clair persistant
✔ Design entièrement responsive
✔ Navigation sidebar type DeepSeek
✔ Animations et transitions CSS
✔ Validation côté client complète

 RESPONSIVITÉ
================================================================================
Le site est entièrement responsive et testé sur :
• Mobile (320px - 767px)
• Tablette (768px - 1023px)
• Desktop (1024px et plus)

Les breakpoints utilisés :
• sm: 640px
• md: 768px
• lg: 1024px
• xl: 1280px

 NOTES IMPORTANTES
================================================================================
• Aucun back-end n'est implémenté (front-end uniquement)
• Les données sont simulées/mockées en JavaScript
• Les formulaires ne soumettent pas réellement de données
• Le localStorage est utilisé pour le thème et "se souvenir de moi"
• Les identifiants sont hardcodés pour la démo (esgis@gmail.com / demo)
• Toutes les validations sont côté client (JavaScript)

 INFORMATIONS DE DÉVELOPPEMENT
================================================================================
Date de développement : Décembre 2025
Filière : IRT - Licence 1
Projet : Épreuve de contrôle terminal HTML/CSS/JavaScript
Encadrement : Mr Faïwaz MARCOS

Les étudiants ont utilisé toutes les ressources à leur disposition :
• IA et assistants de code
• Documentation MDN, W3Schools
• Forums et tutoriels en ligne
• Échanges entre membres du groupe

================================================================================
                          FIN DU DOCUMENT
================================================================================