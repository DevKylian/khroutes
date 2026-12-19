#!/usr/bin/env python3
"""Annonce les adresses du site a IndexNow apres un deploiement (Bing, Yandex...).

Appele par le workflow juste apres le deploiement en production :
    python3 .github/indexnow.py https://exemple.fr
Ne fait jamais echouer le build : affiche le code de reponse et s'arrete.
"""
import glob
import json
import os
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

UA = "Hermes/1.0 (annonce aux moteurs)"
API = "https://api.indexnow.org/indexnow"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"


def lire(url):
    try:
        demande = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(demande, timeout=45) as reponse:
            return reponse.read()
    except Exception:
        return None


def cle_du_depot():
    for dossier in ("public", ".", "apps/web/public", "apps/web"):
        for fichier in sorted(glob.glob(os.path.join(dossier, "*.txt"))):
            nom = os.path.basename(fichier)[:-4]
            if not re.fullmatch(r"[0-9a-fA-F]{32}", nom):
                continue
            try:
                if open(fichier, encoding="utf-8").read().strip() == nom:
                    return nom
            except Exception:
                pass
    return None


def main():
    if len(sys.argv) < 2:
        print("usage : indexnow.py https://exemple.fr")
        return
    base = sys.argv[1].rstrip("/")
    hote = base.split("//", 1)[1]
    cle = cle_du_depot()
    if not cle:
        print(f"IndexNow {hote} : pas de fichier de cle dans le depot, rien envoye")
        return
    brut = lire(base + "/sitemap.xml")
    if not brut:
        print(f"IndexNow {hote} : sitemap illisible, rien envoye")
        return
    try:
        racine = ET.fromstring(brut)
    except ET.ParseError:
        print(f"IndexNow {hote} : sitemap illisible, rien envoye")
        return
    lieux = [e.text.strip() for e in racine.iter(NS + "loc") if e.text]
    if racine.tag.endswith("sitemapindex"):
        toutes = []
        for sous in lieux:
            contenu = lire(sous)
            if contenu is None:
                continue
            try:
                toutes.extend(e.text.strip() for e in ET.fromstring(contenu).iter(NS + "loc") if e.text)
            except ET.ParseError:
                continue
        lieux = toutes
    domaine = hote[4:] if hote.startswith("www.") else hote
    adresses = [u for u in lieux if u.startswith("http")
                and u.split("/")[2].lower() in (hote.lower(), domaine.lower(), "www." + domaine.lower())]
    if not adresses:
        print(f"IndexNow {hote} : sitemap vide, rien envoye")
        return
    cible = adresses[0].split("/")[2]
    corps = json.dumps({"host": cible, "key": cle, "keyLocation": f"https://{cible}/{cle}.txt",
                        "urlList": adresses}).encode()
    demande = urllib.request.Request(API, data=corps, headers={
        "Content-Type": "application/json; charset=utf-8", "User-Agent": UA})
    try:
        with urllib.request.urlopen(demande, timeout=60) as reponse:
            code = reponse.status
    except urllib.error.HTTPError as e:
        code = e.code
    except Exception:
        code = 0
    print(f"IndexNow {hote} : {len(adresses)} adresses -> {code}")


main()
