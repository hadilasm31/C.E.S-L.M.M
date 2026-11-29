# Mbamakoue Connect

Espace numérique du Lycée Léonard Mbamakoue (application web statique, sans serveur).

## Structure

```
index.html                    page principale
css/logo.css                  logo de l'établissement (base64)
css/base.css                  thème et composants
css/ecran-large-bulletin.css  grand écran, profil, bulletin
css/ajouts.css                pastilles, hors-ligne, signatures
css/print.css                 règles d'impression
js/app.js                     toute la logique de l'application
```

## Lancer en local

Ouvrir `index.html` dans le navigateur.

## Publier sur GitHub Pages

1. Créer un dépôt et y envoyer tous les fichiers.
2. Settings → Pages → Source : `main`, dossier `/ (root)`.
3. Le site est disponible à `https://<utilisateur>.github.io/<depot>/`.

## Impression

Le bouton « Imprimer » (et Ctrl+P) n'imprime que le contenu de la page
(bulletin, document), sans en-tête, menus ni boutons. Un bulletin par page A4.
