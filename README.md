# French Christmas Bakery

https://github.com/hassan1096/french-christmas-bakery.git

C'est vrai que lorsqu'on rentre sur ce site, non, déjà, reprendre le dépôt à 100 %, ça n'a rien changé. La première étape. Deuxième étape, tu dois ajouter l'image verte. C'est une animation que j'ai envie d'ajouter sur mon site. Dès que la personne accède au site, derrière, c'est flou et au-dessus, il y a cette animation. Tu prends ça et tu l'animes et tu la mets. Tu vois ? Après, dès qu'elle s'anime, elle finit son animation, vraiment deux secondes, n'importe où dans l'écran où l'utilisateur va appuyer, elle va disparaître et il pourra accéder au site. Mais tu ne la mets pas comme ça avec l'écran en vert, tu supprimes l'arrière-plan. D'accord ? Donc quand l'utilisateur rentre, il y a... L'image derrière le site est d'abord floue. Ensuite, il y a cette animation floue, un peu sombre. Ensuite, il y a cette animation. Ensuite, elle finit deux secondes, elle fait son animation, elle finit. Peu importe où il clique, ça y est, il peut rentrer sur le site. Ensuite, il y a le chapeau qui est sur chez les clients. C'est sur le profil des clients, des avis. Voilà, il faudrait l'incliner un tout petit peu à droite et le décaler aussi un peu à droite et l'ajuster pour que le cercle de la tête du chapeau colle bien avec le cercle du profil. Donc, fais-moi ça et ça sera parfait.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/38c85acd-d827-48d9-9960-f81458ec27c7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

## Publication sur Vercel

1. Importer le dépôt GitHub dans Vercel.
2. Choisir **Other** comme framework et la racine du dépôt comme dossier du projet.
3. Conserver les commandes du fichier `vercel.json` et ne pas forcer de dossier de sortie (`dist` n’est pas le site complet).
4. Déployer : Nitro génère automatiquement la sortie Vercel, y compris les pages `/`, `/fr` et `/en`.

Les images et vidéos sont incluses dans `public/__l5e/assets-v1/` aux mêmes adresses que leurs pointeurs. Aucun identifiant Lovable ni accès à l’aperçu n’est nécessaire. Lors du remplacement d’un média, ajouter sa copie portable au chemin du nouveau pointeur.

Si l’image d’entrée ne peut pas charger, le voile disparaît automatiquement au lieu de bloquer le site. Le fonctionnement normal conserve l’animation de deux secondes et la fermeture au clic.

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
