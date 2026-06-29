# Type Assertion

## as

Force a type. Prefer type narrowing to prevent bugs

```ts
let a: string | number;

(a as string).toLowerCase();
```

## non-null Assertion

Prefer type narrowing null or underfined to prevent bugs

```ts
let i: string | null;

i!.toLocaleLowerCase();
```
