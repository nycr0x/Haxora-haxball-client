<div align="center">

<img src="docs/site/Haxora_Icon.png" width="84" height="84" alt="Haxora" />

<h1>Haxora</h1>

<p><strong>A free, independent HaxBall desktop client for Windows.</strong><br />
Higher FPS without browser throttling — with Match Center replays, instant clips, leaderboards, and bot training.</p>

<p>
  <strong>English</strong> &nbsp;·&nbsp; <a href="README.tr.md">Türkçe</a>
</p>

<p>
  <a href="https://github.com/nycr0x/Haxora-haxball-client/releases/latest"><img src="https://img.shields.io/github/v/release/nycr0x/Haxora-haxball-client?label=release&style=flat-square&labelColor=1a3040&color=4f8fdf" alt="Latest release" /></a>
  <a href="https://github.com/nycr0x/Haxora-haxball-client/releases"><img src="https://img.shields.io/github/downloads/nycr0x/Haxora-haxball-client/total?label=downloads&style=flat-square&labelColor=1a3040&color=4f8fdf" alt="Total downloads" /></a>
  <a href="#installation"><img src="https://img.shields.io/badge/windows-10%20%2F%2011%20x64-4f8fdf?style=flat-square&labelColor=1a3040" alt="Windows 10 / 11 x64" /></a>
</p>

<p>
  <a href="https://github.com/nycr0x/Haxora-haxball-client/releases/latest/download/Haxora-Setup.exe"><strong>Download Installer</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/nycr0x/Haxora-haxball-client/releases/latest/download/Haxora.zip">Portable ZIP</a>
  &nbsp;·&nbsp;
  <a href="https://nycr0x.github.io/Haxora-haxball-client/en/">Website</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/nycr0x/Haxora-haxball-client/issues">Report an Issue</a>
</p>

<br />

<img src="docs/site/screens/match-center.png" alt="Haxora Match Center with replay player, timeline, and achievements" width="900" />

</div>

---

## Features

| Area | What it includes |
| :--- | :--- |
| **Performance** | Runs HaxBall in its own desktop window with configurable frame rate options (*Settings › Game › Performance*). No browser tab overhead and no slowdown in the background. |
| **Match Center (Beta)** | Auto-records recent matches (5 kept by default), imports `.hbr2` replay files, opens shared matches via `MAC-XXXXXX` codes, jumps directly to goal markers, and displays match analysis (possession, shots, xG, passes, tackles, saves, touches) alongside 37 achievements. |
| **Clips & Timeline Editor** | Press `R` mid-match to capture the last 15 seconds (key and duration customizable). Trim segments with timeline handles or `5 / 10 / 15 / 30 s` presets, save locally, or publish to the Clips gallery with tags, voting, comments, and shareable clip codes. |
| **Leaderboard & Profile** | Compare players by overall rating, win rate, matches, wins, goals, assists, and level across *Last 7 days*, *Last 30 days*, or *All time*. Manage your achievement showcase and profile privacy. |
| **Training** | Zero-latency local physics with three modes: **Free practice**, **Keeper bot** (live goal/save counter), and **Press bot**. Supports loading custom `.hbs` stadium files. |
| **Rooms & Friends** | Room search, direct link join, favourite rooms, room history, and **auto-join** queue for full rooms. Online friend list, one-click room join, and non-intrusive mid-match private messages. |
| **Client-Side Muting** | Silence players on your screen only — does not affect anyone else and works even in rooms that relay chat through a bot. |
| **Appearance & Share Codes** | Dark/light theme, accent colors, ball skins, separate score/concede goal effects, hold-to-show emoji avatar reactions, Simple/Normal view, scoreboard & minimap customization. Export and share your visual setup and key bindings with a code. |
| **Integrations** | Built-in **Spotify** playback controls (play, pause, skip without alt-tabbing) and **Discord Rich Presence**. Instant **English / Turkish** language switching. |

---

## Screenshots

<table>
  <tr>
    <td width="50%">
      <img src="docs/site/screens/clip-editor.png" alt="Clip Editor and Match Analysis" />
      <br /><sub><strong>Clip Editor &amp; Match Analysis</strong> — Trim timeline segments and inspect possession, shots, xG, passes, and saves.</sub>
    </td>
    <td width="50%">
      <img src="docs/site/screens/clips.png" alt="Community Clips Gallery" />
      <br /><sub><strong>Clips Gallery</strong> — Filter by period and tag, watch with keyboard controls, comment, or open by clip code.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/site/screens/leaderboard.png" alt="Player Leaderboard" />
      <br /><sub><strong>Leaderboard</strong> — Filter by rating, win rate, goals, assists, or level across time periods.</sub>
    </td>
    <td width="50%">
      <img src="docs/site/screens/training.png" alt="Training Mode against Keeper Bot" />
      <br /><sub><strong>Training Mode</strong> — Local physics with Free practice, Keeper bot, Press bot, and custom <code>.hbs</code> stadiums.</sub>
    </td>
  </tr>
</table>

---

## Installation

Requires **Windows 10 or 11 (64-bit)**.

| Package | Download | How to run |
| :--- | :--- | :--- |
| **Installer** *(recommended)* | [`Haxora-Setup.exe`](https://github.com/nycr0x/Haxora-haxball-client/releases/latest/download/Haxora-Setup.exe) | Run the installer, then launch **Haxora** from the Start menu. |
| **Portable ZIP** | [`Haxora.zip`](https://github.com/nycr0x/Haxora-haxball-client/releases/latest/download/Haxora.zip) | Extract to any folder and run `Haxora.exe` directly. |

Every release on [GitHub Releases](https://github.com/nycr0x/Haxora-haxball-client/releases/latest) publishes SHA-256 hashes for both files. Verify your download in PowerShell:

```powershell
Get-FileHash .\Haxora-Setup.exe -Algorithm SHA256
```

> [!NOTE]
> **Windows SmartScreen:** If Windows says it *"protected your PC"*, click **More info** → **Run anyway**.
> Haxora is a free, independent project shipped without a paid code-signing certificate; Windows displays this standard warning for unsigned binaries.

---

## Shortcuts & Language

| Context | Shortcut | Action |
| :--- | :--- | :--- |
| **In-match** | `R` | Save the last 15 seconds to *Match Center › Clips* (configurable) |
| **Clips player** | `Space` / `Z` / `←` `→` | Play or pause / slow-motion / seek ±2 seconds |
| **Training** | `F` / `R` | Center the ball / reset positions |

Switch between **English** and **Turkish** on first launch, from the `TR / EN` control in the top bar, or under *Settings › General › Language*. The switch applies immediately with no restart.

---

## Privacy & Safety

- **Single official source.** Only download Haxora from this repository’s [Releases](https://github.com/nycr0x/Haxora-haxball-client/releases) page.
- **No account required to play.** Joining rooms, training, and local settings work without signing in. An account is only used for friends, DMs, settings sync, and clip publishing.
- **Local storage.** Themes, key bindings, and favourite rooms are stored locally on your machine.
- **Spotify OAuth.** Connection happens through Spotify’s own sign-in screen; Haxora never sees your password and only controls playback.
- **Client-side architecture.** Built on [node-haxball](https://github.com/wxyz-abcd/node-haxball); client-side features like muting only affect your own screen.

---

## FAQ

<details>
<summary><strong>Does muting affect other players?</strong></summary>
<br />
No. Muting only hides messages on your screen, including in rooms where chat is relayed through a bot.
</details>

<details>
<summary><strong>Is Haxora free? Are there ads?</strong></summary>
<br />
Completely free, with no ads.
</details>

<details>
<summary><strong>Are macOS or Linux builds available?</strong></summary>
<br />
Currently only 64-bit Windows 10 and 11 are supported.
</details>

<details>
<summary><strong>How do I open a clip shared by a friend?</strong></summary>
<br />
Open the <strong>Clips</strong> screen from the main menu and paste their clip code into the <strong>Clip code</strong> field at the top right.
</details>

---

## Feedback

Found a bug or have a suggestion? [Open an issue](https://github.com/nycr0x/Haxora-haxball-client/issues) and include:

- Your Haxora version
- Steps to reproduce the issue
- A screenshot or short recording if relevant

---

<div align="center">
<sub>Haxora is an independent community project with no official affiliation with HaxBall.<br />
Built on <a href="https://github.com/wxyz-abcd/node-haxball">node-haxball</a> · Maintained by <a href="https://github.com/nycr0x">nycr0x</a></sub>
</div>
