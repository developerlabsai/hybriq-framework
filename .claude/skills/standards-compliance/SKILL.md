---
name: standards-compliance
description: Checks code against project standards and reports violations. Use during implementation and verification to ensure code quality.
allowed-tools: Read, Glob, Grep
---

# Standards Compliance Skill

Check code against project standards defined in `standards/`.

## When to Use

- During implementation
- Before committing code
- During verification
- Code review

## Standards Categories

### Global Standards (`standards/global/`)

**Coding Style:**
- Naming conventions
- File organization
- Import ordering
- Comment style

**Error Handling:**
- All errors caught
- User-friendly messages
- Proper logging
- Recovery mechanisms

**Validation:**
- Input validation
- Type checking
- Boundary conditions
- Null/undefined handling

### Frontend Standards (`standards/frontend/`)

**Components:**
- Single responsibility
- Props typing
- State management
- Event handling

**Styling:**
- Design system tokens
- No hardcoded values
- Responsive design
- Dark mode support

**Accessibility:**
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus management

### Backend Standards (`standards/backend/`)

**API Design:**
- RESTful conventions
- Error responses
- Pagination
- Rate limiting

**Database:**
- Query optimization
- Index usage
- Transaction handling
- Migration practices

### Testing Standards (`standards/testing/`)

**Test Quality:**
- Meaningful assertions
- Edge case coverage
- Test isolation
- Clear naming

## Output

Report compliance with:
- Violations found
- Severity level
- Location
- Suggested fix
