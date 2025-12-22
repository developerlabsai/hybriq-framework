---
description: Suggest and execute the next recommended action
---

# Next Action

Analyze current state and suggest the next logical step in the workflow.

## Instructions

1. Read `.speckit/state.yml` to understand current state
2. Determine the next logical action based on workflow and phase
3. Display the recommendation
4. Ask for confirmation before executing

## Logic

### New Project Workflow

```
Phase: not_initialized → Recommend: /new-project
Phase: initialized → Recommend: /plan-product
Phase: product_planned → Recommend: /design-system
Phase: design_system_complete → Recommend: /shape-section [first-section]
Phase: section_shaping → Recommend: /write-spec [active-section]
Phase: section_spec_written → Recommend: /create-tasks [active-section]
Phase: section_tasks_created → Recommend: /implement [active-section]
Phase: section_implementing → Recommend: /verify [active-section]
Phase: section_verified → Recommend: /shape-section [next-section] OR "All sections complete!"
```

### Existing Project Workflow

```
Phase: not_initialized → Recommend: /analyze-project
Phase: analyzed → Recommend: /map-sections
Phase: sections_mapped → Recommend: /reverse-spec [first-section]
Phase: section_spec_reversed → Recommend: /identify-gaps [active-section]
Phase: gaps_identified → Recommend: /remediate [active-section]
Phase: section_remediated → Recommend: /validate [active-section]
Phase: section_validated → Recommend: /reverse-spec [next-section] OR "All sections complete!"
```

## Display Template

```
╔══════════════════════════════════════════════════════════════════╗
║                       NEXT RECOMMENDED ACTION                     ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Current Phase: [PHASE_NAME]                                      ║
║  Active Section: [SECTION_NAME or "None"]                         ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  RECOMMENDED:  /command-name [args]                               ║
║                                                                   ║
║  This will:                                                       ║
║    • [Bullet point explaining what the command does]              ║
║    • [Another bullet point]                                       ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  Execute this action? (yes/no)                                    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## After User Confirms

If user says yes, execute the recommended command.
If user says no, ask what they'd like to do instead.
