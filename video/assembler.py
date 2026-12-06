#!/usr/bin/env python3
"""Assemble la vidéo finale à partir des images (visuels/png) et de la voix off (voix/audio).

Utilisation :
    python3 video/assembler.py            # vidéo finale (voix réelle)
    python3 video/assembler.py --essai    # brouillon sans voix (durées estimées), pour vérifier le rythme

Chaque plan dure le temps de sa voix off, plus une courte respiration.
Quand un plan a deux images, la durée est partagée entre elles.
"""
import argparse, json, os, subprocess, sys, tempfile

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PNG = os.path.join(RACINE, "visuels", "png")
VOIX = os.path.join(RACINE, "voix")
FPS = 25
PAUSE = float(os.environ.get("PAUSE", 1.0))  # respiration après chaque plan (s)
DUREES_MUETTES = {"titre": 8.0, "bibliographie": 15.0}
MOTS_PAR_SECONDE = 2.5  # pour le mode --essai


def duree_audio(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f],
                       capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def trouver_audio(plan_id):
    """Cherche plan_XX avec n'importe quelle extension audio (m4a, mp3, wav, aiff…), insensible à la casse."""
    dossier = os.path.join(VOIX, "audio")
    for f in sorted(os.listdir(dossier)) if os.path.isdir(dossier) else []:
        nom, ext = os.path.splitext(f)
        if nom.lower().replace(" ", "_") == plan_id and ext.lower() in (".m4a", ".mp3", ".wav", ".aiff", ".aif", ".caf", ".ogg", ".webm", ".mp4", ".qta"):
            return os.path.join(dossier, f)
    return None


def preparer_audio(source, dest):
    """Coupe les silences au début et à la fin, puis harmonise le volume (voix enregistrée au micro)."""
    filtre = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,"
              "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.25,areverse,"
              "highpass=f=80,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", source, "-af", filtre, "-ac", "2", dest], check=True)
    return dest


def segment(plan, sortie, essai):
    audio = None if essai else trouver_audio(plan["id"])
    if plan["texte"] and not essai:
        if not audio:
            sys.exit(f"Voix manquante pour {plan['id']} dans voix/audio")
        audio = preparer_audio(audio, sortie + ".wav")
        duree = duree_audio(audio) + PAUSE
    elif plan["texte"]:
        duree = len(plan["texte"].split()) / MOTS_PAR_SECONDE + PAUSE
        audio = None
    else:
        duree = DUREES_MUETTES.get(plan["visuels"][0], 6.0)
        audio = None

    images = [os.path.join(PNG, v + ".png") for v in plan["visuels"]]
    for im in images:
        if not os.path.exists(im):
            sys.exit(f"Image manquante : {im}")
    part = duree / len(images)
    cmd = ["ffmpeg", "-y", "-v", "error"]
    for im in images:
        cmd += ["-loop", "1", "-framerate", str(FPS), "-t", f"{part:.3f}", "-i", im]
    if audio:
        cmd += ["-i", audio]
    else:
        cmd += ["-f", "lavfi", "-t", f"{duree:.3f}", "-i", "anullsrc=r=48000:cl=stereo"]
    filtres = []
    n = int(part * FPS)
    for i in range(len(images)):
        # léger zoom lent, façon « banc-titre », et fondu d'entrée court
        filtres.append(f"[{i}]scale=2304:1296,zoompan=z='1+0.04*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
                       f":d=1:s=1920x1080:fps={FPS},fade=in:0:6,setsar=1[v{i}]")
    filtres.append("".join(f"[v{i}]" for i in range(len(images))) + f"concat=n={len(images)}:v=1:a=0,format=yuv420p[v]")
    a = len(images)
    filtres.append(f"[{a}]aresample=48000,apad,atrim=0:{duree:.3f}[a]")
    cmd += ["-filter_complex", ";".join(filtres), "-map", "[v]", "-map", "[a]", "-t", f"{duree:.3f}",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-b:a", "160k", "-ac", "2", sortie]
    subprocess.run(cmd, check=True)
    return duree


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--essai", action="store_true", help="brouillon sans voix, durées estimées")
    ap.add_argument("--sortie", default=None)
    args = ap.parse_args()
    plans = json.load(open(os.path.join(VOIX, "plans.json")))
    sortie = args.sortie or os.path.join(RACINE, "video", "brouillon.mp4" if args.essai else "emirats_petrole_et_soleil.mp4")
    total = 0
    with tempfile.TemporaryDirectory() as tmp:
        liste = []
        for p in plans:
            f = os.path.join(tmp, p["id"] + ".mp4")
            total += segment(p, f, args.essai)
            liste.append(f"file '{f}'")
            print(f"✓ {p['id']}  ({total // 60:.0f} min {total % 60:02.0f} s)", flush=True)
        open(os.path.join(tmp, "liste.txt"), "w").write("\n".join(liste))
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", os.path.join(tmp, "liste.txt"),
                        "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-tune", "stillimage",
                        "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", sortie], check=True)
    print(f"Vidéo : {sortie}  ·  durée {total // 60:.0f} min {total % 60:02.0f} s")
    if not 648 <= total <= 792:
        print("⚠️  Hors de la fourchette demandée (10 min 48 – 13 min 12) : ajuster le texte ou la vitesse de la voix.")


if __name__ == "__main__":
    main()
