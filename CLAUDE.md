# Hybriq SpecKit Framework

## Quick Start

Type `/start` to begin. The framework will guide you through the entire process.

---

## Workflow Selection

### Starting a NEW Project?
```
/new-project
```

### Working with an EXISTING Project?
```
/analyze-project
```

### Not sure what to do next?
```
/status    - See where you are
/next      - Get the next recommended action
/help      - See all available commands
```

---

## Current Project State

**Workflow:** Not started
**Phase:** Not initialized
**Active Section:** None

> This section auto-updates as you progress through the workflow.

---

## Framework Rules

1. **Specs First** - Never write code without a specification
2. **Standards Always** - All code must follow project standards
3. **Track Everything** - Use beads for issue tracking
4. **Verify Always** - Every implementation gets verified against its spec
5. **One Section at a Time** - Complete one section before starting another

---

## Command Quick Reference

### New Project Flow
| Step | Command | What It Does |
|------|---------|--------------|
| 1 | `/new-project` | Initialize project structure |
| 2 | `/plan-product` | Define vision, roadmap, tech stack |
| 3 | `/design-system` | Create design tokens and rules |
| 4 | `/shape-section [name]` | Gather requirements for a section |
| 5 | `/write-spec [name]` | Write the specification |
| 6 | `/create-tasks [name]` | Break spec into tasks |
| 7 | `/implement [name]` | Build the section |
| 8 | `/verify [name]` | Verify implementation |

### Existing Project Flow
| Step | Command | What It Does |
|------|---------|--------------|
| 1 | `/analyze-project` | Scan and understand codebase |
| 2 | `/map-sections` | Identify logical sections |
| 3 | `/reverse-spec [name]` | Generate spec from code |
| 4 | `/identify-gaps [name]` | Find issues and gaps |
| 5 | `/remediate [name]` | Fix identified issues |
| 6 | `/validate [name]` | Verify compliance |

### QA / Post-Development
| Command | What It Does |
|---------|--------------|
| `/qa-audit` | Full QA audit (code, security, tests, accessibility) |
| `/qa-security` | Deep OWASP Top 10 security analysis |
| `/qa-tests` | Test coverage analysis & generation |
| `/qa-fix` | Auto-fix issues where safe |

### Utility Commands
| Command | Description |
|---------|-------------|
| `/status` | Show current progress and state |
| `/next` | Suggest and execute next action |
| `/help` | Show all commands with descriptions |

---

## Project Structure

```
your-project/
├── .claude/           # Framework commands & agents
├── specs/             # Specifications (source of truth)
│   ├── product/       # Vision, roadmap, tech stack
│   ├── architecture/  # System design, data model
│   ├── design-system/ # UI rules, tokens, components
│   └── sections/      # Feature specifications
├── standards/         # Coding standards
├── .speckit/          # Framework state
└── CLAUDE.md          # This file
```

---

## Standards Location

When implementing, always check:
- **Global:** `standards/global/` - Applies to all code
- **Frontend:** `standards/frontend/` - UI/UX rules
- **Backend:** `standards/backend/` - API/database rules
- **Testing:** `standards/testing/` - Test conventions

---

## Getting Help

- Type `/help` for command reference
- Type `/help [command]` for specific command help
- Check `specs/` for project specifications
- Check `standards/` for coding standards
