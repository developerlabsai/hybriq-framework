---
description: Show all available commands with descriptions
argument-hint: [command-name]
---

# Help

Display help information. If a command name is provided, show detailed help for that command.

## Instructions

If `$ARGUMENTS` is empty, show the full command reference.
If `$ARGUMENTS` contains a command name, show detailed help for that command.

## Full Command Reference

```
╔══════════════════════════════════════════════════════════════════╗
║                    SPECKIT COMMAND REFERENCE                      ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  GETTING STARTED                                                  ║
║  ─────────────────────────────────────────────────────────────── ║
║  /start              Interactive welcome and workflow selection   ║
║  /status             Show current progress dashboard              ║
║  /next               Suggest and execute next action              ║
║  /help [cmd]         Show this help or help for specific command  ║
║  /dashboard          Visual progress overview                     ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  NEW PROJECT WORKFLOW                                             ║
║  ─────────────────────────────────────────────────────────────── ║
║  /new-project        Initialize a new project with framework      ║
║  /plan-product       Define vision, roadmap, and tech stack       ║
║  /design-system      Create design tokens and UI rules            ║
║  /shape-section      Gather requirements for a feature section    ║
║  /write-spec         Write specification from requirements        ║
║  /create-tasks       Break specification into tasks               ║
║  /implement          Implement a section or task group            ║
║  /verify             Verify implementation against spec           ║
║                                                                   ║
║  Usage: Follow steps 1-8 in order. Use /next for guidance.        ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  EXISTING PROJECT WORKFLOW                                        ║
║  ─────────────────────────────────────────────────────────────── ║
║  /analyze-project    Analyze existing codebase structure          ║
║  /map-sections       Identify logical feature sections            ║
║  /reverse-spec       Generate specification from existing code    ║
║  /identify-gaps      Find gaps, issues, and improvements          ║
║  /remediate          Fix identified gaps and issues               ║
║  /validate           Validate code against specifications         ║
║                                                                   ║
║  Usage: Follow steps 1-6 in order. Use /next for guidance.        ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  QA / POST-DEVELOPMENT                                            ║
║  ─────────────────────────────────────────────────────────────── ║
║  /qa-audit          Full QA audit (code, security, tests, a11y)   ║
║  /qa-security       Deep OWASP Top 10 security analysis           ║
║  /qa-tests          Test coverage analysis & generation           ║
║  /qa-fix            Auto-fix issues where safe                    ║
║                                                                   ║
║  Usage: Run after development for quality assessment.             ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  EXAMPLES                                                         ║
║  ─────────────────────────────────────────────────────────────── ║
║  /shape-section auth          Shape the "auth" section            ║
║  /write-spec dashboard        Write spec for "dashboard"          ║
║  /implement settings task-2   Implement task group 2 in settings  ║
║  /qa-audit                    Run full QA audit                   ║
║  /qa-tests --generate         Generate missing tests              ║
║  /help implement              Get detailed help for /implement    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Command-Specific Help

If user asks for help on a specific command (e.g., `/help implement`), provide:

1. Command syntax
2. What it does
3. Prerequisites (what must be done before)
4. What it produces
5. Example usage
6. Common issues

Example for `/help implement`:

```
╔══════════════════════════════════════════════════════════════════╗
║                      /implement                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  SYNTAX                                                           ║
║  /implement [section-name] [task-group?]                          ║
║                                                                   ║
║  DESCRIPTION                                                      ║
║  Implements a section based on its specification and tasks.       ║
║  Can implement all tasks or a specific task group.                ║
║                                                                   ║
║  PREREQUISITES                                                    ║
║  • Section must have a spec: specs/sections/[name]/spec.md        ║
║  • Section must have tasks: specs/sections/[name]/tasks.md        ║
║  • Design system must be complete                                 ║
║                                                                   ║
║  OUTPUTS                                                          ║
║  • Implementation code in appropriate directories                 ║
║  • Tests for implemented functionality                            ║
║  • Screenshots in verification/screenshots/                       ║
║  • Updated tasks.md with completed checkboxes                     ║
║                                                                   ║
║  EXAMPLES                                                         ║
║  /implement auth              Implement all of auth section       ║
║  /implement auth task-1       Implement only task group 1         ║
║  /implement dashboard         Implement dashboard section         ║
║                                                                   ║
║  AGENTS USED                                                      ║
║  • implementer (single task group)                                ║
║  • orchestrator (multiple task groups)                            ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
