# Lifecycle Hooks

Runs only once unlike $effect that runs on state change

## onMount

```ts
import { onMount } from "svelte";

onMount(() => {
  console.log("the component has mounted");

  return () => console.log("runs on unmount");
});
```

## onDestroy

```ts
import { onDestroy } from "svelte";

onDestroy(() => {
  console.log("the component is being destroyed");
});
```

## tick

tick returns a promise that resolves once any pending state changes have been applied, or the next microtask if there are none
