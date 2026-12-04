#!/bin/bash
# Génère la voix off de chaque plan avec les voix intégrées du Mac.
# Utilisation (dans le Terminal, depuis ce dossier) :  bash generer_voix.sh
# Pour changer de voix :  VOIX="Audrey (Premium)" bash generer_voix.sh
# Lister les voix françaises :  say -v '?' | grep fr_
VOIX="${VOIX:-Thomas}"
VITESSE="${VITESSE:-140}"   # mots par minute
cd "$(dirname "$0")"
mkdir -p audio
for f in plan_*.txt; do
  nom="${f%.txt}"
  say -v "$VOIX" -r "$VITESSE" -f "$f" -o "audio/$nom.aiff" && \
  afconvert -f m4af -d aac "audio/$nom.aiff" "audio/$nom.m4a" && rm "audio/$nom.aiff"
  echo "✓ $nom"
done
echo "Terminé : les fichiers sont dans le dossier voix/audio"
