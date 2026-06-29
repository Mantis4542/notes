# Interfaces

Favor types over interfaces. Interfaces useful for global types such as window. There is
no declaration merging in types

```ts
// ERROR: duplicate identifier User
type User = {};
type User = {};

// No error
interface User {}
interface User {}
```

Interface example

```ts
export {};

declare global {
  interface Window {
    // Window already
    google: Google;
  }

  interface Google {
    accounts: {
      prompt: () => void;
    };
  }
}

window.google; // Typescript sees this as type Google
```

## Extends

```ts
interface Dog: Extends {}
```
