---
description: "Téléchargez Nutria FMV Maker et Player pour Windows et Linux : libres et gratuits, en version alpha."
---

# Télécharger

!!! warning "Alpha"
    Des choses peuvent casser ou changer. Gardez des copies de vos projets :
    une alpha plus récente peut ne pas les ouvrir exactement comme vous les
    avez laissés, et une plus ancienne n'ouvre pas les projets plus récents.

| | |
|---|---|
| **Nutria FMV Maker** | L'éditeur. [Versions](https://github.com/k-pasta/Nutria_FMV_Maker/releases) |
| **Nutria FMV Player** | Joue les histoires. [Versions](https://github.com/k-pasta/Nutria_FMV_Player/releases) |

Sur la page d'une version, téléchargez le fichier pour votre système sous
**Assets**.

## Windows 10 ou 11 (64 bits)

Décompressez-le n'importe où et lancez le programme qu'il contient.

- Windows peut dire « Windows a protégé votre ordinateur », car le programme
  n'est pas signé. Cliquez sur **Informations complémentaires**, puis sur
  **Exécuter quand même**.
- S'il manque un fichier `VCRUNTIME` ou `MSVCP`, installez le
  [Visual C++ Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe)
  de Microsoft.

## Linux (expérimental)

Construit sur Ubuntu 24.04. Installez les bibliothèques, puis décompressez-le
et lancez le programme qu'il contient :

```sh
sudo apt install libmpv2 libgtk-3-0t64 ffmpeg libtag1v5
```

## Mises à jour

Il n'y a pas de mises à jour automatiques : téléchargez la version suivante
sur les mêmes pages.
