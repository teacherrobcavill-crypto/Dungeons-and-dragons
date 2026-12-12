# Decide platform and authoring workflow (Twine vs. custom React/Vite vs. hybrid)

Type: grilling
Status: resolved
Blocked by: 01, 02

## Question

Using the findings from [Evaluate Twine 2, TwineJS, and Twee tooling for visual + AI-agent authoring](01-twine-and-twee-capabilities.md) and [Audit reusable pieces from this repo for a standalone IF engine](02-repo-framework-reuse-audit.md), decide:

1. Which approach we are committing to:
   - **Pure Twine** (e.g., SugarCube 2 + Twee 3 / Tweego + visual graph workflow)
   - **Standalone React/Vite IF app** built using this repo's stack
   - **Hybrid** (e.g., author/visualize in Twine/Twee, render in a custom web UI — or vice versa)
2. Whether we need a quick throwaway vertical-slice `prototype` ticket to feel the authoring and playing workflow before locking the decision.

## Answer

- **Platform locked**: **SugarCube 2 (v2.37.3+) + multi-file Twee 3 + Tweego**.
- **Dropped**: Standalone custom React/Vite IF engine and hybrid React-renderer options — 2,500–4,500 LOC of custom IF plumbing is unnecessary overhead.
- **Authoring constraint**: Treat *Twee 3 Language Tools*' visual story map strictly as a **read-only visualizer** (never an editor) so AI-agent edits to `.twee` files on disk never conflict with the extension.
- **Prototype promoted**: Graduated [Build 5-passage SugarCube 2 mobile vertical-slice prototype](07-sugarcube-vertical-slice-prototype.md) as the immediate next ticket to validate mobile `StoryInterface` CSS, clickable touch-friendly SVG hub map, multi-slot + disk-bundle saves/undo, AI-agent multi-file `.twee` edits, and local iPhone delivery method.
