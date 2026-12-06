## Code Structure & Formatting Rules

When creating or refactoring TypeScript/TSX files, wrap each non-empty section in WebStorm foldable regions using `// region -------- <Section Name> --------` at the start and `// endregion` at the end, in the following exact order:

1. **Types & Interfaces**: `// region -------- Types & Interfaces --------` (use `Types` or `Interfaces` if only one kind exists)
2. **Constants & Components**: `// region -------- Functions && Constants --------` (use `Constants` or `Functions` if only one kind exists)

### Section Header & Region Rules:
- **Primary entity**: Always place the main function/component/hook/provider of the file at the end without wrapping it in a `// region` block.
- **Single-section files**: If a file contains only a single group of code (e.g., only interfaces/types, only constants, or only re-exports) and no other sections, do **not** wrap it in `// region ... // endregion` comments.
- **Multi-section files**: When there are two or more blocks (counting the unwrapped primary entity), wrap the preceding non-empty sections in WebStorm foldable regions starting with `// region -------- <Section Name> --------` and closing with `// endregion`.
- Completely omit empty sections.
- Adjust the section title dynamically to reflect only the entity types actually present in that section.


### Import Formatting Rules:
- For consecutive single-line imports, pad spaces before `from` so all `from` keywords align vertically in a single column.
- Separate multi-line imports from adjacent single-line or multi-line imports with a blank line.

### Example:
```ts
import { useState } from 'react';
import { clsx }     from 'clsx';

import {
  ThemeProvider,
  useTheme,
  type ThemeId,
} from './theme';

import { Button }         from '@/components/ui/Button';
import type { UserProps } from '@/types/user';

// region -------- Interfaces --------
export interface UserProfile {
  id: string;
}
// endregion

// region -------- Functions && Constants --------
export function formatUser(user: UserProfile) {
  return user.id;
}

const DEFAULT_LIMIT = 10;
// endregion

export function UserSection({ id }: UserProfile) {
  return (
    <section>
      <p>{id}</p>
    </section>
  )
}
```
