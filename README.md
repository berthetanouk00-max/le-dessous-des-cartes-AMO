# Le Dessous des cartes : Émirats arabes unis, pétrole et soleil

Maquette audiovisuelle (environ 12 min) pour le cours *Asie et Moyen-Orient*, spécialité *Enjeux d'extraction et ressources énergétiques*.

## Contenu du dossier

| Dossier | Contenu |
|---|---|
| `script/script.md` | Plan minuté, découpage des plans et texte de la voix off |
| `script/sources.md` | Sources de chaque chiffre, avec les points à vérifier |
| `visuels/png/` | Images prêtes pour le montage (1920 × 1080) |
| `visuels/src/` | Fichiers qui servent à fabriquer les images (cartes, encadrés) |
| `references/` | Captures de l'émission utilisées comme modèle de style |

## Fabrication

Les images sont générées automatiquement à partir des fichiers de `visuels/src/` :

```bash
cd visuels && npm install && node render.js
```

Fonds de carte : [Natural Earth](https://www.naturalearthdata.com/) (domaine public). Polices : Bebas Neue, Oswald, Open Sans (licence libre SIL OFL).

Réalisé avec l'aide de Claude (IA, Anthropic).
