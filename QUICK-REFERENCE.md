# Hybriq SpecKit Framework - Quick Reference

## Getting Started

```
/start                    # Interactive welcome (recommended)
/status                   # See where you are
/next                     # Get next recommended action
/help                     # Show all commands
```

---

## New Project Workflow

```
Step 1 → /new-project         Initialize project structure
           │
           ▼
Step 2 → /plan-product        Define vision, roadmap, tech stack
           │
           ▼
Step 3 → /design-system       Create design tokens and rules
           │
           ▼
Step 4 → /shape-section       Gather requirements for section
           │                   [repeat for each section]
           ▼
Step 5 → /write-spec          Create formal specification
           │
           ▼
Step 6 → /create-tasks        Break spec into tasks
           │
           ▼
Step 7 → /implement           Build the section
           │
           ▼
Step 8 → /verify              Verify implementation
           │
           ▼
         [Next section or DONE]
```

---

## Existing Project Workflow

```
Step 1 → /analyze-project     Scan codebase structure
           │
           ▼
Step 2 → /map-sections        Identify logical sections
           │
           ▼
Step 3 → /reverse-spec        Generate spec from code
           │                   [repeat for each section]
           ▼
Step 4 → /identify-gaps       Find issues and gaps
           │
           ▼
Step 5 → /remediate           Fix identified issues
           │
           ▼
Step 6 → /validate            Verify compliance
           │
           ▼
         [Next section or DONE]
```

---

## Command Reference

### New Project Commands

| Command | Args | Description |
|---------|------|-------------|
| `/new-project` | - | Initialize new project |
| `/plan-product` | - | Define vision/roadmap/tech |
| `/design-system` | - | Create design tokens |
| `/shape-section` | `[name]` | Gather requirements |
| `/write-spec` | `[name]` | Write specification |
| `/create-tasks` | `[name]` | Create task breakdown |
| `/implement` | `[name] [group?]` | Implement section |
| `/verify` | `[name]` | Verify implementation |

### Existing Project Commands

| Command | Args | Description |
|---------|------|-------------|
| `/analyze-project` | - | Analyze codebase |
| `/map-sections` | - | Map code to sections |
| `/reverse-spec` | `[name]` | Generate spec from code |
| `/identify-gaps` | `[name?]` | Find gaps and issues |
| `/remediate` | `[name]` | Fix identified issues |
| `/validate` | `[name?]` | Validate compliance |

### QA / Post-Development Commands

| Command | Args | Description |
|---------|------|-------------|
| `/qa-audit` | - | Full QA audit (code, security, tests, a11y) |
| `/qa-security` | - | Deep OWASP Top 10 security analysis |
| `/qa-tests` | `[--generate]` | Test coverage analysis & generation |
| `/qa-fix` | `[--category] [--priority]` | Auto-fix issues where safe |

### Utility Commands

| Command | Description |
|---------|-------------|
| `/start` | Interactive welcome |
| `/status` | Show progress dashboard |
| `/next` | Suggest next action |
| `/help` | Show command help |
| `/help [cmd]` | Help for specific command |

---

## QA Workflow (Post-Development)

```
After Development → /qa-audit         Comprehensive quality assessment
                      │
                      ▼
                   /qa-security       Deep security analysis (OWASP Top 10)
                      │
                      ▼
                   /qa-tests          Coverage analysis & test generation
                      │
                      ▼
                   /qa-fix            Auto-fix safe issues
                      │
                      ▼
                   Review & Ship
```

---

## Project Structure

```
your-project/
├── .claude/
│   ├── commands/         # Slash commands
│   ├── agents/           # Specialized agents
│   └── skills/           # Auto-discovered skills
│
├── specs/
│   ├── product/          # Vision, roadmap, tech-stack
│   ├── architecture/     # System design, analysis
│   ├── design-system/    # Colors, typography, components
│   └── sections/         # Feature specifications
│       └── [section]/
│           ├── planning/
│           │   ├── initialization.md
│           │   ├── requirements.md
│           │   └── visuals/
│           ├── spec.md
│           ├── tasks.md
│           └── verification/
│               ├── screenshots/
│               └── reports/
│
├── standards/
│   ├── global/           # All code standards
│   ├── frontend/         # UI standards
│   ├── backend/          # API/DB standards
│   └── testing/          # Test standards
│
├── .speckit/
│   ├── state.yml         # Current progress
│   └── registry.json     # Spec index
│
└── CLAUDE.md             # AI instructions
```

---

## Key Files

| File | Purpose |
|------|---------|
| `specs/product/vision.md` | Product vision and mission |
| `specs/product/roadmap.md` | Feature roadmap |
| `specs/product/tech-stack.md` | Technology decisions |
| `specs/design-system/design-system.md` | Design rules |
| `specs/sections/[name]/spec.md` | Feature specification |
| `specs/sections/[name]/tasks.md` | Task breakdown |
| `.speckit/state.yml` | Current workflow state |

---

## Golden Rules

1. **Never code without a spec** - If code feels confusing, the spec is incomplete
2. **Follow standards always** - Check `standards/` before writing code
3. **One section at a time** - Complete one before starting another
4. **Verify everything** - Run `/verify` after implementation
5. **Track progress** - Use `/status` to see where you are

---

## Tips

- Use `/next` when unsure what to do
- Use `/status` to see overall progress
- Use `/help [command]` for detailed help
- Check `specs/` for source of truth
- Check `standards/` for coding rules

---

## Troubleshooting

**"Command not found"**
- Check you're in the right directory
- Run `/help` to see available commands

**"Prerequisites not met"**
- Check `/status` for current phase
- Complete required steps first

**"Spec incomplete"**
- Run `/shape-section` again to gather more requirements
- Ask for clarification on ambiguous areas

---

## Getting Help

```
/help                     # All commands
/help [command]           # Specific command help
/status                   # Current progress
```
