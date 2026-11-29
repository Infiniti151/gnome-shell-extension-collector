# gnome-shell-extension-collector

[![Build](https://img.shields.io/github/actions/workflow/status/Infiniti151/gnome-shell-extension-collector/build.yml?branch=main&style=for-the-badge&logo=github-actions&logoColor=white&label=Build)](https://github.com/Infiniti151/gnome-shell-extension-collector/actions/workflows/build.yml)
[![GNOME Shell](https://img.shields.io/badge/GNOME-45--51-4A86CF?style=for-the-badge&logo=gnome&logoColor=white)](https://www.gnome.org/)
[![License](https://img.shields.io/github/license/Infiniti151/gnome-shell-extension-collector?style=for-the-badge)](LICENSE)

A GNOME Shell extension that keeps the [Collector](https://github.com/mijorus/Collector) window always on top.

This is a fork of [mijorus/gnome-shell-extension-collector](https://github.com/mijorus/gnome-shell-extension-collector), updated to work on GNOME 45 through 51. The TypeScript and Node.js build tooling has been removed, so the extension is plain JavaScript with nothing to compile.

## ⬇️ Installation

### From a release (recommended)

1. Download the latest `.zip` from the [Releases](https://github.com/Infiniti151/gnome-shell-extension-collector/releases/latest) page.

2. Install it with the GNOME extensions tool:

   ```bash
   gnome-extensions install --force /path/to/collector-pip@infiniti151.github.io.shell-extension.zip
   ```

3. Log out and back in on Wayland, or press `Alt+F2`, type `r` and press Enter on X11.

4. Enable the extension:

   ```bash
   gnome-extensions enable collector-pip@infiniti151.github.io
   ```

### From source

1. Clone the repository:

   ```bash
   git clone https://github.com/Infiniti151/gnome-shell-extension-collector.git
   cd gnome-shell-extension-collector
   ```

2. Copy the extension into your extensions directory, named after the UUID in `metadata.json`:

   ```bash
   EXT_PATH="$HOME/.local/share/gnome-shell/extensions/collector-pip@infiniti151.github.io"
   mkdir -p "$EXT_PATH"
   cp -r src/* "$EXT_PATH"
   ```

3. Restart GNOME Shell as above, then run:
   ```bash
   gnome-extensions enable collector-pip@infiniti151.github.io
   ```

## 🙏 Credits

- [mijorus](https://github.com/mijorus) for the original [gnome-shell-extension-collector](https://github.com/mijorus/gnome-shell-extension-collector) and the [Collector](https://github.com/mijorus/Collector) app
- [bennypowers](https://github.com/bennypowers) for [gnome-shell-extension-firefox-pip](https://github.com/bennypowers/gnome-shell-extension-firefox-pip), which the original extension was forked from

## 📜 License

Distributed under the same license as the upstream project. See [LICENSE](LICENSE) for details.