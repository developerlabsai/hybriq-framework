# Hybriq SpecKit Framework

A unified, specification-driven development framework for AI-assisted software engineering with Claude Code.

## Overview

SpecKit Framework transforms software development from "build first, understand later" to "specify clearly, build deliberately." It provides a structured workflow for both new projects and existing codebases.

## Quick Start

### For New Projects

```bash
# Clone the template
git clone https://github.com/hybriq/speckit-framework my-project
cd my-project

# Start Claude Code
claude

# Begin the workflow
> /start
```

### For Existing Projects

```bash
cd your-existing-project

# Initialize framework
npx @hybriq/speckit-init

# Start Claude Code
claude

# Begin analysis
> /analyze-project
```

## Workflows

### New Project Workflow (8 Steps)

```
/new-project      → Initialize project structure
/plan-product     → Define vision, roadmap, tech stack
/design-system    → Create design tokens and rules
/shape-section    → Gather requirements
/write-spec       → Create specification
/create-tasks     → Break into tasks
/implement        → Build the section
/verify           → Verify implementation
```

### Existing Project Workflow (6 Steps)

```
/analyze-project  → Scan codebase
/map-sections     → Identify sections
/reverse-spec     → Generate specs from code
/identify-gaps    → Find issues
/remediate        → Fix issues
/validate         → Verify compliance
```

## Key Commands

| Command | Description |
|---------|-------------|
| `/start` | Interactive welcome |
| `/status` | Show progress dashboard |
| `/next` | Suggest next action |
| `/help` | Show all commands |

## Project Structure

```
your-project/
├── .claude/
│   ├── commands/     # Slash commands
│   ├── agents/       # Specialized agents
│   └── skills/       # Auto-discovered skills
├── specs/
│   ├── product/      # Vision, roadmap, tech-stack
│   ├── design-system/# Design tokens
│   └── sections/     # Feature specifications
├── standards/        # Coding standards
├── .speckit/         # Framework state
└── CLAUDE.md         # AI instructions
```

## Core Philosophy

1. **Specs First** - Never code without a specification
2. **Standards Always** - Follow project standards
3. **One Section at a Time** - Complete incrementally
4. **Verify Everything** - Implementation matches spec
5. **Track Progress** - Always know where you are

## Components

SpecKit Framework integrates:

- **Design-OS** - Product planning and design
- **Agent-OS** - Specialized AI agents
- **SpecKit** - Specification templates and validation
- **Beads** - Issue tracking and memory

## Requirements

- Node.js 18+
- Claude Code CLI
- Git

## Documentation

- [Quick Reference](./QUICK-REFERENCE.md)
- [Framework Specification](./HYBRIQ-SPECKIT-FRAMEWORK.md)

## License

MIT
