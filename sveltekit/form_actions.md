# Form Actions

```ts
import type { Actions } from './$types';

export const actions = {
  default: async (event) => {} satisfies Actions;
}
```

Invoke form actions with form POST

```svelte
<form method="POST"></form>
```

## Named Actions

```ts
export const actions = {
  login: async (event) => {},
} satisfies Actions;
```

```svelte
<form method="POST" action="?/login"></form>
```
