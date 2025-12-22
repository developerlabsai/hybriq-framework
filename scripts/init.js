#!/usr/bin/env node

/**
 * Hybriq SpecKit Framework - Init Script
 *
 * Usage: npx @hybriq/speckit-init
 *
 * This script initializes the SpecKit framework in an existing project.
 */

const fs = require('fs');
const path = require('path');

const FRAMEWORK_FILES = {
  directories: [
    '.claude/commands/new-project',
    '.claude/commands/existing-project',
    '.claude/commands/common',
    '.claude/agents',
    '.claude/skills/spec-validation',
    '.claude/skills/standards-compliance',
    'specs/product',
    'specs/architecture',
    'specs/design-system',
    'specs/sections',
    'standards/global',
    'standards/frontend',
    'standards/backend',
    'standards/testing',
    '.speckit'
  ]
};

function printBanner() {
  console.log(`
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║            HYBRIQ SPECKIT FRAMEWORK                              ║
║            Initialization Script                                 ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
`);
}

function createDirectories() {
  console.log('Creating directory structure...\n');

  FRAMEWORK_FILES.directories.forEach(dir => {
    const fullPath = path.join(process.cwd(), dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      console.log(`  ✓ Created: ${dir}`);
    } else {
      console.log(`  ○ Exists:  ${dir}`);
    }
  });

  console.log('');
}

function createStateFile() {
  const statePath = path.join(process.cwd(), '.speckit/state.yml');

  if (!fs.existsSync(statePath)) {
    const timestamp = new Date().toISOString();
    const state = `# SpecKit Framework State File
version: 1.0.0
project_name: "${path.basename(process.cwd())}"
description: ""
created_at: "${timestamp}"
updated_at: "${timestamp}"

workflow: ""
current_phase: ""

phases:
  initialized:
    status: pending
  product_planning:
    status: pending
  design_system:
    status: pending
  section_specification:
    status: pending
    sections: {}

sections: {}
active_section: null
active_task_group: null

tech_stack:
  frontend: null
  backend: null
  database: null

beads:
  initialized: false
`;

    fs.writeFileSync(statePath, state);
    console.log('  ✓ Created: .speckit/state.yml');
  } else {
    console.log('  ○ Exists:  .speckit/state.yml');
  }
}

function createClaudeMd() {
  const claudePath = path.join(process.cwd(), 'CLAUDE.md');

  const claudeContent = `# Hybriq SpecKit Framework

## Quick Start

Type \`/start\` to begin. The framework will guide you through the entire process.

---

## Workflow Selection

### Starting a NEW Project?
\`\`\`
/new-project
\`\`\`

### Working with an EXISTING Project?
\`\`\`
/analyze-project
\`\`\`

### Not sure what to do next?
\`\`\`
/status    - See where you are
/next      - Get the next recommended action
/help      - See all available commands
\`\`\`

---

## Current Project State

**Workflow:** Not started
**Phase:** Not initialized
**Active Section:** None

---

## Framework Rules

1. **Specs First** - Never write code without a specification
2. **Standards Always** - All code must follow project standards
3. **Track Everything** - Use beads for issue tracking
4. **Verify Always** - Every implementation gets verified against its spec
5. **One Section at a Time** - Complete one section before starting another

---

## Quick Commands

| Command | Description |
|---------|-------------|
| \`/start\` | Interactive welcome |
| \`/status\` | Show progress dashboard |
| \`/next\` | Suggest next action |
| \`/help\` | Show all commands |

---

## Project Structure

\`\`\`
specs/           # Specifications (source of truth)
standards/       # Coding standards
.speckit/        # Framework state
.claude/         # Commands, agents, skills
\`\`\`
`;

  if (!fs.existsSync(claudePath)) {
    fs.writeFileSync(claudePath, claudeContent);
    console.log('  ✓ Created: CLAUDE.md');
  } else {
    // Append framework section to existing CLAUDE.md
    const existing = fs.readFileSync(claudePath, 'utf8');
    if (!existing.includes('Hybriq SpecKit Framework')) {
      fs.appendFileSync(claudePath, '\n\n---\n\n' + claudeContent);
      console.log('  ✓ Updated: CLAUDE.md (appended framework section)');
    } else {
      console.log('  ○ Exists:  CLAUDE.md (already has framework section)');
    }
  }
}

function createBasicStandards() {
  const codingStylePath = path.join(process.cwd(), 'standards/global/coding-style.md');

  if (!fs.existsSync(codingStylePath)) {
    const content = `# Coding Style Standards

## Naming Conventions

- **Files:** kebab-case (e.g., \`user-profile.tsx\`)
- **Components:** PascalCase (e.g., \`UserProfile\`)
- **Functions:** camelCase (e.g., \`getUserProfile\`)
- **Constants:** SCREAMING_SNAKE_CASE (e.g., \`MAX_RETRIES\`)
- **Types/Interfaces:** PascalCase (e.g., \`UserProfile\`)

## File Organization

- One component per file
- Group related files in directories
- Keep files under 300 lines

## Formatting

- Use Prettier defaults
- 2 space indentation
- Single quotes for strings
- Semicolons required

## Comments

- Comment why, not what
- Use JSDoc for public APIs
- Keep comments up to date
`;

    fs.writeFileSync(codingStylePath, content);
    console.log('  ✓ Created: standards/global/coding-style.md');
  }
}

function printCompletion() {
  console.log(`
╔══════════════════════════════════════════════════════════════════╗
║                    INITIALIZATION COMPLETE                        ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  The SpecKit Framework has been initialized.                      ║
║                                                                   ║
║  Next steps:                                                      ║
║                                                                   ║
║    1. Open this project in your IDE with Claude Code              ║
║    2. Type /start for an interactive introduction                 ║
║                                                                   ║
║  Or use:                                                          ║
║    /new-project      - For a new project from scratch             ║
║    /analyze-project  - For an existing project                    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
`);
}

// Main execution
function main() {
  printBanner();

  console.log('Initializing SpecKit Framework...\n');

  createDirectories();
  createStateFile();
  createClaudeMd();
  createBasicStandards();

  printCompletion();
}

main();
