# Declaration File

Override global types with .d.ts such as window

```ts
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
