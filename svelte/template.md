# Template

## {#if}

```svelte
{#if answer === 42}
  <p>What is the question</p>
{:else if === 0}
  <p>Incorrect</p>
{:else}
  <p>Something</p>
{/if}
```

## {#each}

```svelte
{#each item as item, index}
  <li>{i + 1}: {item.name} x {item.qty}</li>
{/each}
```

### with key

```svelte
{#each item as item (item.id)}
  <li>{i + 1}: {item.name} x {item.qty}</li>
{/each}
```

### with both

```svelte
{#each item as item (item.id)}
  <li>{i + 1}: {item.name} x {item.qty}</li>
{/each}
```

## {#await}

```svelte
<script>
    let userPromise = fetch('/api/user').then(r => r.json());
</script>

{#await userPromise}
    <p>Loading...</p>
{:then user}
    <h1>{user.name}</h1>
{:catch error}
    <p>{error.message}</p>
{/await}
```

## {#snippet}

Snippets and render tags are a way to create reusable chunks of markup

```svelte
{#snippet something(someParam)}
  <p>{someParam}</p>
{/snippet}

{@render something('hello')}

```

### Children Snippet

```svelte
<script lang="ts">
  let { children } = $props();
</script>

<p>{@render children()}</p>
```

## {@html}

Escape the passed string to prevent XSS attack. Library DOMPurify

## {@attach}
