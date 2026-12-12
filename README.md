<div align="center">
  <a href="https://youtu.be/eeaPJOVtqVc">
    <img src="https://img.youtube.com/vi/eeaPJOVtqVc/0.jpg" alt="Craft Anything GitHub: Clone ANY App UI in Seconds Without Code!">
  </a>
  <h3>📺 <a href="https://youtu.be/eeaPJOVtqVc">Watch the full tutorial on YouTube</a></h3>
</div>

# Craft Anything: Clean-Room Reverse Engineering & Reconstruction Engine

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Protocol: Model Context Protocol](https://img.shields.io/badge/Protocol-MCP%20Native-cyan.svg)](https://github.com/storytold/craft-anything)
[![Local Footprint: 4GB VRAM / 16GB RAM](https://img.shields.io/badge/Local%20Footprint-4GB%20VRAM%20%2F%2016GB%20RAM-teal.svg)](https://github.com/storytold/craft-anything)

> *"Craft Anything shifts reverse engineering from high-risk binary deconstruction into safe, clean-room functional recreation—coupling 320 compiled Rust inspection probes with local LLM coding orchestrators to rebuild complete web apps, utilities, and UI systems from scratch."*

---

## ℹ️ Ce que contient ce dépôt

Ce dépôt est une **démo de gabarits** : trois modèles HTML (`templates/`), leurs fichiers d'entrée (`inputs/`) et un script qui les assemble. Il **ne contient pas** le moteur Rust ni le serveur MCP (320 outils) décrits plus bas : ceux-ci vivent dans le dépôt [storytold/craft-anything](https://github.com/storytold/craft-anything) et ne sont pas vérifiés ici.

### Générer les sorties

```bash
node scripts/build.mjs   # Node >= 18, aucune dépendance
```

Le script lit `inputs/` et remplit les `{{PLACEHOLDERS}}` des gabarits pour produire `outputs/` (ignoré par git) :

| Entrée | Gabarit | Sortie |
| :--- | :--- | :--- |
| `inputs/task1_legacy_portal.html` | `templates/modernized_saas_template.html` | `outputs/task1_modernized_dashboard.html` |
| `inputs/task2_arcade_spec.json` | `templates/retro_arcade_template.html` | `outputs/task2_retro_arcade_rebuilder.html` |
| `inputs/task3_wizard_flow.json` | `templates/enterprise_flow_template.html` | `outputs/task3_enterprise_flow_studio.html` |

Seuls certains champs sont lus (titre, dimensions du canvas, raquette, balle, briques, KPI, lignes du tableau). Les autres valeurs de la spec (vitesses, couleurs, étapes de l'assistant) sont encore codées en dur dans les gabarits. Les sorties sont autonomes : le CSS Tailwind compilé (`styles/tailwind.css`) est intégré, sans CDN ni police distante.

### Développement

```bash
npm install
npm run css        # recompile styles/tailwind.css après avoir modifié un gabarit ou build.mjs
npm test           # génère les sorties puis lance les tests Playwright (tests/smoke.cjs)
```

Si Playwright ne trouve pas son navigateur, indiquez-le avec `CHROMIUM_PATH=/chemin/vers/chromium`. La CI (`.github/workflows/ci.yml`) vérifie que le CSS est à jour, valide les JSON, génère les sorties et lance les tests (fonctionnement hors ligne, formulaires étiquetés, contrôles clavier/souris/tactile).

### Aperçu

| Tableau de bord | Arcade | Assistant |
| :---: | :---: | :---: |
| ![Tableau de bord](docs/screenshots/task1.png) | ![Arcade](docs/screenshots/task2.png) | ![Assistant](docs/screenshots/task3.png) |

Régénérer les captures : `SCREENSHOTS=1 npm test`.

---

## 📊 Production Test Workflows

| Workflow | Capability Tested | Input Artifact | Expected Deliverable |
| :--- | :--- | :--- | :--- |
| **Legacy SaaS Dashboard Modernizer** | Automated layout hierarchy isolation, responsive grid conversion, and modern Tailwind component synthesis | Outdated tabular enterprise management portal capture | Production-grade modern responsive dashboard with dark slate styling and dynamic SVG KPI sparklines |
| **Retro Arcade Physics & Mini-Game Rebuilder** | Clean-room game loop extraction, canvas coordinate mapping, and zero-asset collision mechanics | Classic arcade physics loop and paddle bounce state specification | Standalone 60 FPS playable retro arcade game with responsive canvas controls and real-time score HUD |
| **Enterprise Multi-Step Flow & Wizard Studio** | Field dependency extraction, dynamic branching logic, and interactive state validation | Multi-step SaaS onboarding workflow capture with input validation rules | Responsive multi-step wizard studio with live form validators, state transition inspector, and dynamic progress bar |

---

## ⚡ Terminal Setup: Install & Launch MCP Server

Run this single PowerShell block in your terminal to clone the engine, compile the CLI binary, verify doctor check, and spin up the live MCP server daemon exposing all 320 tools:

```powershell
# Clone official repo, compile native CLI binary, verify doctor check, and spin up live MCP server
git clone https://github.com/storytold/craft-anything.git
cd craft-anything
cargo install --path apps/craft-anything-cli
craft-anything-cli doctor
craft-anything-cli mcp
```

---

## 🤖 Antigravity Production Agent Prompts

Copy and paste these exact instructions directly into your Google Antigravity Agent Mission Control panel. The agent handles configuration, tool execution, and deliverable creation automatically:

### Setup: Auto-Register MCP Server
```text
Register the 'craft-anything' MCP server in the active Antigravity configuration using command 'craft-anything-cli' and args ['mcp']. Confirm the connection is active and ready to run clean-room inspection tools.
```

### Task 1: Legacy SaaS UI Modernizer
```text
Connect to the 'craft-anything' MCP server. Inspect 'inputs/task1_legacy_portal.html' using clean-room DOM probes. Rebuild the interface into a modern responsive Tailwind dark-mode dashboard with SVG sparklines and node metrics. Save the output to 'outputs/task1_modernized_dashboard.html'.
```

### Task 2: Retro Arcade Physics & Game Rebuilder
```text
Connect to the 'craft-anything' MCP server. Inspect the physics spec in 'inputs/task2_arcade_spec.json'. Reconstruct a fully playable 60-FPS HTML5 canvas brick-breaker game with paddle controls, collision physics, and score HUD. Save the output to 'outputs/task2_retro_arcade_rebuilder.html'.
```

### Task 3: Enterprise Multi-Step Flow & Wizard Studio
```text
Connect to the 'craft-anything' MCP server. Inspect the form workflow in 'inputs/task3_wizard_flow.json'. Build an interactive multi-step wizard with live validation and real-time JSON state inspection. Save the output to 'outputs/task3_enterprise_flow_studio.html'.
```

---

## 🛠️ Practical Use Cases

- 🛡️ **Clean-Room Legal Recreation**: Rebuild vital legacy frontends or mission-critical utilities without touching proprietary source repositories or risking decompiler licensing entanglements.
- ⚡ **Legacy SaaS UI Modernization**: Ingest older Bootstrap or outdated web frameworks and automatically produce modular, accessible Tailwind CSS and modern web components.
- 🎮 **Zero-Asset Game Loop Deconstruction**: Extract frame-rate timings, velocity vectors, and collision detection rules to recreate lightweight canvas games from scratch.
- 📊 **Telemetry-Free Layout Scraper**: Utilize 320 native Rust inspection tools to isolate clean DOM hierarchies, typography scales, and design tokens without downloading bloated tracking scripts.

---

## 🗺️ Future Feature Roadmap

- 🚀 **Automated Visual Likeness Tuning**: Integrate real-time perceptual image hashing to verify structural match accuracy without LLM evaluation score hallucinations.
- 🧩 **Native Antigravity Skill Registration**: Package Craft Anything as a zero-setup local Antigravity subagent for one-click reverse engineering workflows.
- 🌐 **Full MCP Bidirectional Bridge**: Enable seamless two-way communication between local agent worktrees and native desktop inspection daemons.
- 📱 **Mobile UI Viewport Emulation**: Expand inspection probes to automatically extract multi-resolution touch gesture bindings and mobile-first layouts.

---

## 🏷️ Search Tags & Keywords

`Craft Anything` `Craft Anything GitHub` `Craft Anything Rust` `Craft Anything MCP` `Craft Anything CLI` `reverse engineer AI` `website cloning` `local app cloner` `Craft Anything AI` `AI website clone` `reverse engineering` `clean room AI` `artcraft craft anything` `rea anything` `rea github` `github rea` `rea anything github` `reverse engineer anything github` `reverse engineer anything` `craftanything` `craft-anything` `rea reverse engineer anything` `craft-anything github` `rea local setup` `ai app clone`
