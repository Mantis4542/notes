# Routing

## +page.svelte

```ts
import type { PageProps } from "./$types";

let { data, params }: PageProps = $props();

// src/routes/blog/[slug]/+page.svelte
const post = $derived(await getPost(params.slug));
```

## +page.ts

Load data before render on both client and server

```ts
import type { PageLoad } from "./$types";

export const load: PageLoad = ({ params }) => {
  return {};
};
```

## +page.server.ts

Server only code

```ts
import type { PageServerLoad } from "./$types"; // Replaces PageLoad that runs on both client and server

export const load: PageServerLoad = async ({ params }) => {
  return {};
};
```

## +layout.svelte

```ts
<script>
  import type { LayoutProps } from './$types';

  let { data, children }: LayoutProps = $props();
</script>

{@render children()}
```

### +layout.ts

`LayoutLoad` type

### +layout.server.ts

`LayoutServerLoad`

## +server.ts

api endpoints

```ts
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = ({ url }) => {
  return new Response();
};
```

### Fallback method handler

Match any unhandled request methods

```ts
export const POST: RequestHandler = async ({ request }) => {};

export const fallback: RequestHandler = async ({ request }) => {};
```

## Load vs Actions

`load` read data from server. `actions` write data to server using `<form>` element

## +error.svelte

Custom error message

```ts
<script lang="ts">
  import { page } from '$app/state';
</script

<h1>{page.status}: {page.error.message}</h1>
```
