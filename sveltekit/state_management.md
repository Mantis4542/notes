# State Management

```svelte
<script lang="ts">
// src/routes/+layout.svelte
import { setContext } from 'svelte'
import type { LayoutProps } from './$types';

let { data }: LayoutProps = $props();
setContext('user', () => data.user);
</script>

<script lang="ts">
// src/routes/users/+page.svelte
import { getContext } from 'svelte';

const user = getContext('user')
</script>
<p>Welcome {user().name}</p>
```

## Storing state in URL

If you have state that should survive a reload and/or affect SSR, such as filters or sorting rules on a table, URL search parameters (like `?sort=price&order=ascending`) are a good place to put them. You can put them in `<a href="...">` or `<form action="...">` attributes, or set them programmatically via `goto('?key=value')`. They can be accessed inside load functions via the url parameter, and inside components via `page.url.searchParams`.
