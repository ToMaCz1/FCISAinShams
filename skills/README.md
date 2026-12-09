# Skills: how we build lectures

Each skill is a plain instruction file an AI follows to build lecture pages the same way every time.

| Skill | What it is |
|---|---|
| `fcis-lesson/` | **Shared:** how every lecture page is built (rules, steps, checks, publishing). |
| `fcis-physics1/` | **Subject profile:** Physics 1's Drive folders, lecture↔chapter map, conventions and fitting practicals. |
| `fcis-ps/` | **Subject profile:** Probability & Statistics (Drive folders, lecture↔section map, conventions, practicals). |
| `fcis-calc1/` | **Subject profile:** Calculus 1 (Drive folders, where the handwritten-section transcriptions are, lecture↔section map, conventions, practicals). |
| `fcis-ics/` | **Subject profile:** Intro to Computer Science (Drive folders, where the handwritten-notes transcriptions are, lecture↔sheet/lab map, conventions, practicals). |
| `fcis-<subject>/` | Added for each subject after its **Lecture 1** is finished and approved. |

## How to use them
**Claude Code:** copy the skill folders into `.claude/skills/` in your project (or your user folder `~/.claude/skills/`). They then load automatically. Then just say e.g. *"Make Physics 1 lecture 3"*.

**Antigravity / any other AI:** start the session with:
> Read `AGENTS.md`, `skills/fcis-lesson/SKILL.md` and `skills/fcis-physics1/SKILL.md`, then make Physics 1 lecture 3. Follow them exactly.

## Adding a new subject
1. Build that subject's **Lecture 1** together, fully, using `fcis-lesson`.
2. Copy `fcis-physics1/SKILL.md` to `fcis-<subject>/SKILL.md` and fill in the new subject's details: Drive folders, lecture list, conventions, which practicals suit it, and Lecture 1's decisions.
3. Test the new skill on Lecture 2 in a fresh session. If something comes out wrong, **fix the skill**, not just the page.
4. Push, with a `CHANGELOG.md` entry.

Keep skills up to date: when a rule or layout changes, change the skill in the same commit.
