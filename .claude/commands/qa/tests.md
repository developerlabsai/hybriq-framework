---
description: Analyze test coverage and generate missing tests
argument-hint: [--generate]
---

# Test Coverage Analysis

Analyze test coverage and optionally generate missing tests.

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      TEST COVERAGE ANALYSIS                       ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  This will:                                                       ║
║    [1] Analyze existing test coverage                             ║
║    [2] Identify untested code                                     ║
║    [3] Evaluate test quality                                      ║
║    [4] Generate missing tests (if requested)                      ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 1: Run Coverage Report

Execute test coverage tool:

```bash
# For npm projects
npm run test -- --coverage --json

# For Python
pytest --cov=. --cov-report=json

# Parse results
```

## Step 2: Analyze Coverage by Area

```
╔══════════════════════════════════════════════════════════════════╗
║  COVERAGE BY DIRECTORY                                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Directory            Stmts    Cover    Status                    ║
║  ─────────────────────────────────────────────────────────────── ║
║  src/components/      450      45%      [!] Low                   ║
║  src/hooks/           120      30%      [!] Critical              ║
║  src/api/             200      85%      [✓] Good                  ║
║  src/utils/           80       100%     [✓] Excellent             ║
║  src/pages/           300      55%      [⚠] Needs work            ║
║  src/services/        150      70%      [⚠] Acceptable            ║
║                                                                   ║
║  TOTAL                1300     58%      [⚠] Below target (80%)    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 3: Identify Untested Code

```
╔══════════════════════════════════════════════════════════════════╗
║  UNTESTED FILES                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  No Tests (0% coverage):                                          ║
║    [!] src/components/LoginForm.tsx                               ║
║    [!] src/components/Dashboard/Charts.tsx                        ║
║    [!] src/hooks/useAuth.ts                                       ║
║    [!] src/hooks/useApi.ts                                        ║
║                                                                   ║
║  Low Coverage (<50%):                                             ║
║    [⚠] src/components/UserProfile.tsx (35%)                       ║
║    [⚠] src/pages/Settings.tsx (42%)                               ║
║    [⚠] src/services/auth.ts (48%)                                 ║
║                                                                   ║
║  Missing Test Types:                                              ║
║    [!] No integration tests for API endpoints                     ║
║    [!] No E2E tests for user flows                                ║
║    [⚠] No error boundary tests                                    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 4: Evaluate Test Quality

```
╔══════════════════════════════════════════════════════════════════╗
║  TEST QUALITY ANALYSIS                                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Test Count: [N] tests in [M] files                               ║
║                                                                   ║
║  Quality Indicators:                                              ║
║    [✓] Tests have meaningful descriptions                         ║
║    [⚠] 5 tests have weak assertions (toBeTruthy only)             ║
║    [✗] 3 tests have no assertions                                 ║
║    [⚠] 2 tests depend on execution order                          ║
║                                                                   ║
║  Coverage Types:                                                  ║
║    [✓] Happy path testing                                         ║
║    [⚠] Limited error case testing                                 ║
║    [✗] No edge case testing                                       ║
║    [⚠] Limited boundary testing                                   ║
║                                                                   ║
║  Mocking:                                                         ║
║    [✓] API calls properly mocked                                  ║
║    [⚠] Some tests use real network calls                          ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 5: Generate Missing Tests (if --generate)

If user passes `--generate` or confirms they want tests generated:

For each untested file:
1. Read the source file
2. Identify exported functions/components
3. Generate appropriate tests
4. Follow existing test patterns in the project

### Test Generation Template

For React Components:
```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { ComponentName } from './ComponentName';

describe('ComponentName', () => {
  it('renders without crashing', () => {
    render(<ComponentName />);
  });

  it('displays expected content', () => {
    render(<ComponentName />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  it('handles user interaction', () => {
    const onAction = jest.fn();
    render(<ComponentName onAction={onAction} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onAction).toHaveBeenCalled();
  });

  it('handles error state', () => {
    render(<ComponentName error="Error message" />);
    expect(screen.getByText('Error message')).toBeInTheDocument();
  });

  it('handles loading state', () => {
    render(<ComponentName loading />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });
});
```

For Hooks:
```typescript
import { renderHook, act } from '@testing-library/react';
import { useHookName } from './useHookName';

describe('useHookName', () => {
  it('returns initial state', () => {
    const { result } = renderHook(() => useHookName());
    expect(result.current.value).toBe(initialValue);
  });

  it('updates state correctly', () => {
    const { result } = renderHook(() => useHookName());
    act(() => {
      result.current.setValue('new value');
    });
    expect(result.current.value).toBe('new value');
  });
});
```

For API/Services:
```typescript
import { apiFunction } from './apiFunction';

// Mock fetch or axios
jest.mock('axios');

describe('apiFunction', () => {
  it('returns data on success', async () => {
    axios.get.mockResolvedValue({ data: expectedData });
    const result = await apiFunction();
    expect(result).toEqual(expectedData);
  });

  it('handles errors', async () => {
    axios.get.mockRejectedValue(new Error('Network error'));
    await expect(apiFunction()).rejects.toThrow('Network error');
  });
});
```

## Display Results

```
╔══════════════════════════════════════════════════════════════════╗
║                    TEST ANALYSIS COMPLETE                         ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Current Coverage: [X]%                                           ║
║  Target Coverage:  80%                                            ║
║  Gap:              [Y]%                                           ║
║                                                                   ║
║  Tests Generated:  [N] (if --generate used)                       ║
║  Files Created:    [N]                                            ║
║                                                                   ║
║  Estimated New Coverage: [Z]%                                     ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  Next Steps:                                                      ║
║    1. Review generated tests                                      ║
║    2. Run tests: npm test                                         ║
║    3. Fix any failing tests                                       ║
║    4. Add edge case tests manually                                ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
