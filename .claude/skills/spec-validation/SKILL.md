---
name: spec-validation
description: Validates specification documents for completeness and quality. Auto-discovers when specs are created or modified. Use to verify specs have all required sections.
allowed-tools: Read, Glob
---

# Spec Validation Skill

Validate specification documents against the SpecKit standard format.

## When to Use

- After creating a new spec.md
- When reviewing existing specifications
- Before implementation begins

## Validation Checklist

### Required Sections

- [ ] **Goal** - Clear 1-2 sentence objective
- [ ] **User Stories** - At least 1, max 3
- [ ] **Functional Requirements** - Grouped and specific
- [ ] **Data Contract** - Types/interfaces defined
- [ ] **UI Structure** - Screens and components listed
- [ ] **UI States** - Loading, empty, error defined
- [ ] **Acceptance Criteria** - Testable per feature
- [ ] **Out of Scope** - Explicit exclusions

### Quality Checks

- [ ] Requirements are specific and testable
- [ ] No ambiguous language ("should", "might")
- [ ] Data contract is complete
- [ ] UI references design system components
- [ ] All states are defined
- [ ] Acceptance criteria are verifiable
- [ ] Out of scope prevents scope creep

### Cross-References

- [ ] References valid design system components
- [ ] Tech stack alignment
- [ ] No conflicts with other sections

## Output

Report validation results with:
- Pass/Fail status
- Issues found
- Recommendations
