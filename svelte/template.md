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

Attachments are functions that run in an effect when an element is mounted to the DOM or when state read inside the function updates. Optionally, they can return a function that is called before the attachment re-runs, or after the element is later removed from the DOM.

```svelte
<script lang="ts">
function to(element) {
  console.log('element mounted')

  return () => console.log('element unmounted')
}
</script>

<div {@attach to} class="box"></div>
```

Pass in options

```svelte
<script lang="ts">
function to(options) {
  return (element) => {}
}
</script>

<div {@attach to({ something: ''})} class="box"></div>
```

## {@debug}

console.log() alternative

```svelte
<script lang="ts">
  let user = {}
</script>

{@debug user}
```

## bind

Allow data to flow child to parent `bind:property={expression}`

```svelte
<input bind:value={value} /> // bind inputs value to value property
```

## style

```svelte
<script>
let myColour = 'red';
</script>
<div style:color={myColour}></div>
<div style="color: red;"></div>
```

### Custom CSS properties

```svelte
<div style:--myColour={myColour}></div>
```

## Class

```svelte
<div class={large ? 'large' : 'small' }></div>
```
