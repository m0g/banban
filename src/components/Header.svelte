<script>
  /** @type {{ name: string, children?: import('svelte').Snippet }} */
  let { name, children } = $props();
</script>

<header class="flex min-h-14 shrink-0 items-center justify-between gap-4 px-4 py-2.5 sm:px-5">
  <h1 class="truncate text-xl font-bold tracking-tight">{name}</h1>
  {#if children}
    <div class="flex shrink-0 items-center gap-3">{@render children()}</div>
  {/if}
</header>
