---
description: Start the SpecKit workflow - guides you to the right path
---

# Welcome to Hybriq SpecKit Framework

Display this welcome screen to the user:

```
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║            HYBRIQ SPECKIT FRAMEWORK                              ║
║            Specification-Driven Development                      ║
║                                                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║   What would you like to do?                                     ║
║                                                                  ║
║   [1] Start a NEW project from scratch                           ║
║       → /new-project                                             ║
║                                                                  ║
║   [2] Work with an EXISTING project                              ║
║       → /analyze-project                                         ║
║                                                                  ║
║   [3] Check current STATUS                                       ║
║       → /status                                                  ║
║                                                                  ║
║   [4] Get HELP with commands                                     ║
║       → /help                                                    ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

## Your Task

1. Display the welcome screen above
2. Ask the user which option they'd like (1, 2, 3, or 4)
3. Based on their answer:
   - Option 1: Explain that you'll run `/new-project` and ask for confirmation
   - Option 2: Explain that you'll run `/analyze-project` and ask for confirmation
   - Option 3: Run the `/status` command
   - Option 4: Run the `/help` command

Be friendly and guide them through the process. This is their entry point to the framework.
