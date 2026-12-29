---
name: write-tests
description: Write Jest unit tests for a utility, hook or component. Use when asked to add or write frontend tests.
---

# Skill: write-tests

Write Jest unit tests for a given utility, hook, or component.

## Usage

```
/write-tests <file-or-directory-path>
```

Examples:

- `/write-tests src/shared/utils/formatDate.ts`
- `/write-tests src/shared/hooks/useDebounce.ts`
- `/write-tests src/features/customers/utils`

## File placement

Tests live in a `__tests__/` folder inside the feature or shared folder they cover (`testMatch` in `jest.config.cjs`: `**/__tests__/**/*.test.ts(x)`), never next to the source file.

```
src/shared/utils/formatDate.ts   → src/shared/utils/__tests__/formatDate.test.ts
src/shared/hooks/useX.ts         → src/shared/hooks/__tests__/useX.test.ts
src/features/x/utils/y.ts        → src/features/x/utils/__tests__/y.test.ts
```

The Jest environment is `node` (no DOM). Render components with the helpers in `src/test-utils/` (see `src/test-utils/access.tsx`).

---

## Pure utility function

```ts
import { formatDate } from "../formatDate";

describe("formatDate", () => {
  it("formats ISO string to DD.MM.YYYY", () => {
    expect(formatDate("2024-01-15T10:00:00Z")).toBe("15.01.2024");
  });

  it("returns empty string for null input", () => {
    expect(formatDate(null)).toBe("");
  });
});
```

---

## Custom hook

`@testing-library/react` and a DOM environment are not installed. Keep the logic in a pure function under `utils/` and test that; for render output use `renderToStaticMarkup` from `react-dom/server` as in `src/test-utils/access.tsx`.

---

## Zustand store action

```ts
import { useFeatureStore } from "../feature.store";
import { FeatureAPI } from "../../services/feature.api";

jest.mock("../../services/feature.api");

describe("useFeatureStore actions", () => {
  beforeEach(() => {
    useFeatureStore.setState({ items: null, loading: false });
  });

  it("sets items on successful fetchAll", async () => {
    const mockItems = [{ id: 1, name: "Test" }];
    jest.mocked(FeatureAPI.getAll).mockResolvedValue({
      data: mockItems,
      message: "ok",
    });

    await useFeatureStore.getState().actions.fetchAll();

    expect(useFeatureStore.getState().items).toEqual(mockItems);
    expect(useFeatureStore.getState().loading).toBe(false);
  });
});
```

---

## API static class

```ts
import { CustomersAPI } from "../customers.api";
import Fetcher from "@/shared/utils/instance";

jest.mock("@/shared/utils/instance");

describe("CustomersAPI.getAll", () => {
  it("calls correct endpoint with params", async () => {
    jest.mocked(Fetcher).mockResolvedValue({ data: [], message: "ok" });

    await CustomersAPI.getAll({ page: 1, limit: 10 });

    expect(Fetcher).toHaveBeenCalledWith(
      expect.objectContaining({ method: "GET" }),
    );
  });
});
```

---

## Rules

- Describe: one per function/hook/class, nested per case
- Test names: `'returns X when Y'` / `'calls X when Y'` — no "should"
- No `any` in test assertions — use typed matchers
- `toMatchObject` for partial shape checks, `toBe` for primitives
- Cover: happy path · null/empty input · error case
- After writing, run `npx jest --config jest.config.cjs <path>` and fix failures before reporting done
