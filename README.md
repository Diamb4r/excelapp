# Excel Avancé - Application Mobile

Ce projet est une application mobile basée sur HTML/CSS/JS, enveloppée avec Apache Cordova pour Android (APK) et iOS (IPA).

## Fonctionnalités
- Guide interactif sur les fonctionnalités avancées d’Excel
- Navigation par chapitres
- Exercices pratiques, astuces, tableaux, mises en forme dynamiques
- Design moderne et responsive

## Structure du projet
- `www/` : Contient tous les fichiers web (HTML, CSS, JS, images)
- `config.xml` : Configuration Cordova
- `platforms/` : Plateformes ajoutées (android, ios)
- `plugins/` : Plugins Cordova utilisés

## Installation et build

### Prérequis
- Node.js
- Cordova (`npm install -g cordova`)
- Android Studio (pour Android) ou Xcode (pour iOS)

### Installation
```bash
npm install
```

### Ajouter une plateforme
```bash
cordova platform add android   # Pour Android
cordova platform add ios       # Pour iOS (sur Mac)
```

### Build
```bash
cordova build android   # Génère l’APK
cordova build ios       # Génère l’IPA
```

### Tester sur un appareil
```bash
cordova run android
```

## Déploiement
- Ouvrir le dossier `platforms/android` dans Android Studio pour signer et publier l’APK.
- Pour iOS, ouvrir dans Xcode.

## Licence
MIT
