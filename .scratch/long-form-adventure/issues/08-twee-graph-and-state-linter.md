# Port validateAdventureGraph into a multi-file Twee 3 CLI linter

Type: task
Status: open
Blocked by: 03

## Question

**(AFK / plumbing)** Port the graph-validation approach from MythicBot's `validateAdventureGraph` (`src/services/storyEngine.js`) into a fast, zero-ceremony CLI linter for multi-file `.twee` passages so every AI-agent writing pass can be verified automatically.

Must catch:
1. Dead `[[link]]` / `<<goto>>` / `data-passage` targets pointing to nonexistent passages.
2. Unreachable or orphan passages (excluding explicit special passages like `StoryInit`, `StoryInterface`, `StoryCaption`, etc.).
3. Undefined or misspelled SugarCube state variables (`$var`) referenced in passages/conditions that are never initialized in `StoryInit` (or declared in a schema/allowlist).
