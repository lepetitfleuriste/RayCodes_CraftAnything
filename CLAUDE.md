<!-- Source : https://github.com/multica-ai/andrej-karpathy-skills (licence MIT, auteur : forrestchang) -->

# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

# Règles du projet Craft Anything

Ces règles sont propres à ce dépôt. En cas de conflit avec les consignes générales ci-dessus, elles l'emportent.

## Structure du dépôt

- `inputs/` : sources à inspecter (captures, spécifications). **Lecture seule** : ne jamais les modifier.
- `templates/` : modèles HTML de référence, avec des emplacements `{{NOM_EN_MAJUSCULES}}` à remplir.
- `outputs/` : livrables générés. Dossier ignoré par git (comme `assets/`, `models/`, `craft-anything/` et `.env`) : ne pas forcer son ajout dans un commit.

## Tâches et livrables

| Tâche | Entrée | Modèle | Livrable |
| :--- | :--- | :--- | :--- |
| 1. Modernisation d'un portail SaaS | `inputs/task1_legacy_portal.html` | `templates/modernized_saas_template.html` | `outputs/task1_modernized_dashboard.html` |
| 2. Jeu d'arcade (casse-briques) | `inputs/task2_arcade_spec.json` | `templates/retro_arcade_template.html` | `outputs/task2_retro_arcade_rebuilder.html` |
| 3. Assistant multi-étapes | `inputs/task3_wizard_flow.json` | `templates/enterprise_flow_template.html` | `outputs/task3_enterprise_flow_studio.html` |

Respecter exactement ces chemins et noms de fichiers.

## Règles de reconstruction

- **Clean-room** : reconstruire à partir de la structure et du comportement observés, sans jamais copier de code propriétaire.
- **Valeurs issues des entrées** : dimensions, couleurs, champs et étapes viennent des fichiers de `inputs/`. Ne pas inventer de valeurs quand l'entrée les fournit.
- **Partir du modèle** : remplacer chaque emplacement `{{...}}` ; aucun ne doit rester dans un livrable.
- **Un seul fichier HTML autonome** par livrable, sans étape de build.
- **Style cohérent avec les modèles** : thème sombre (fond `#08090d`), accent orange `#f97316`. Tâches 1 et 3 : Tailwind via CDN et police Plus Jakarta Sans. Tâche 2 : CSS et JavaScript natifs sur `<canvas>`, sans bibliothèque.
- **Serveur MCP `craft-anything`** (`craft-anything-cli mcp`) : l'utiliser s'il est disponible. S'il ne l'est pas, le dire, et ne jamais prétendre avoir utilisé ses outils.

## Vérification avant de déclarer une tâche terminée

1. `grep -n '{{' outputs/<livrable>.html` ne renvoie rien.
2. Le fichier s'ouvre dans un navigateur sans erreur dans la console.
3. Le comportement attendu fonctionne : jeu jouable à 60 FPS avec score (tâche 2), validation des champs et passage d'une étape à l'autre (tâche 3), tableau de bord responsive avec sparklines SVG (tâche 1).
