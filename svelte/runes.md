# Runes

## $state

```svelte
<script>
  let count = $state(0);
</script>

<button onclick={() => count++}>clicks: {count}</button>
```

### Passing state into functions

### Passing state across modules

Below example can be replaced with Nested Reactivity

```ts
export function createCounter() {
  let count = $state(0);

  return {
    get count() {
      return count;
    },
    set count(value) {
      count = value;
    },
  };
}
```

```svelte
<script lang="ts">
import { createCounter } from "./Counter.svelte.ts";

let counter = createCounter();
</script>

<button onclick={() => counter.count += 1}>
  {counter.count}
</button>
```

### Nested Reactivity

Inside $state svelte wraps objects and arrays with Proxies which intercept reads and writes of objects and array properties and turns them into signals

```ts
export function createCounter() {
  let counter = $state({ count: 0 });

  return counter;
}
```

```svelte
<script lang="ts">
import { createCounter } from "./Counter.svelte.ts";

let counter = createCounter();
</script>

<button onclick={() => counter.count += 1}>
  {counter.count}
</button>
```

## $derived

Derived values without side effects. Do not mutate state. $derived is recalculated whenever one of its dependencies are updated

```ts
let a = $state(0);
let b = $derived(a + 2);
```

### $derived.by

More complex derivations that accept a function as its argument

```ts
let total = $derived.by(() => {
  let total = 1 + 1;

  return total;
});
```

## $effect

Effects are functions that run when state updates, and can be used for handling side effects

```ts
$effect.pre(() => {
  console.log("before DOM updates");
});

$effect(() => {
  console.log("after DOM update");

  return () => {
    console.log("runs before next rerun and when component is destroyed");
  };
});
```

Avoid depending on state that the effect is mutating otherwise it will cause a loop

```ts
$effect(() => {
  if (!user) {
    user = await fetchUser(userId);
  }
});
```

### Dependencies

```ts
let state = $state({ value: 0 });
let derived = $derived({ value: state.value + 2 });

// Runs once because state is never reassigned (only mutated)
$effect(() => {
  state;
});

// Runs whenever state.value changes
$effect(() => {
  state.value;
});

// runs whenever whenever derived changes as derived is a new object each time
$effect(() => {
  derived;
});
```

## $props

```svelte
<script lang="ts">
  import MyComponent from './MyComponent.svelte';
</script>
<MyComponent hello="world" />
```

```svelte
<script lang="ts">
  let { hello } = $props();
</script>
<p>{hello}</p>
```

### Fallback values

```ts
let { adjective = "happy" } = $props();
```

## $bindable

Two way binding on props

```svelte
// Something component
<script lang="ts">
  let { something = $bindable() } = $props();

  <input bind:value={something} />
</script>
```

```svelte
<script lang="ts">
  import Something from './something.svelte';

  let message = $state('hello');
</script>

<Something bind:value={message} />
```

## $inspect

console.log() on state change

```ts
let count = $state(0);
let message = $state("hello");

$inspect(count, message); // console.log() when ever count or message update
```

### $inspect.trace()

Any time the function re-runs as part of a effect or derived, information will be printed to the console about which pieces of reactive state caused the effect to fire

```ts
$effect(() => {
  $inspect.trace();
  doSomeWork();
});
```

## $host

????
