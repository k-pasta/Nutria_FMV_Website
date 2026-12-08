---
description: "Download Nutria FMV Maker and Player for Windows and Linux: free and open source, alpha releases."
---

# Download

!!! warning "Alpha"
    Things can break and change. Keep backups of your projects: a newer
    alpha may not open them exactly as you left them, and an older one can't
    open newer projects.

| | |
|---|---|
| **Nutria FMV Maker** | The editor. [Releases](https://github.com/k-pasta/Nutria_FMV_Maker/releases) |
| **Nutria FMV Player** | Plays stories. [Releases](https://github.com/k-pasta/Nutria_FMV_Player/releases) |

On a release's page, download the file for your system under **Assets**.

## Windows 10 or 11 (64-bit)

Unzip it anywhere and start the program inside.

- Windows may say "Windows protected your PC", because the program isn't
  signed. Click **More info**, then **Run anyway**.
- If it says a `VCRUNTIME` or `MSVCP` file is missing, install Microsoft's
  [Visual C++ Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe).

## Linux (experimental)

Built on Ubuntu 24.04. Install the libraries, then unpack it and start the
program inside:

```sh
sudo apt install libmpv2 libgtk-3-0t64 ffmpeg libtag1v5
```

## Updates

There are no automatic updates: download the next version from the same
pages.
