<script>
  /**
   * @type {{
   *   title: string,
   *   message?: string,
   *   children: import('svelte').Snippet,
   *   footer: import('svelte').Snippet
   * }}
   */
  let { title, message, children, footer } = $props();
</script>

<main class="flex min-h-0 grow flex-col items-center overflow-y-auto px-4 py-[10vh]">
  <div class="w-full max-w-sm">
    <img src="/favicon.svg" alt="" class="mx-auto size-11" />
    <h1 class="mt-5 text-center text-2xl font-bold tracking-tight">{title}</h1>
    <div
      class="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 shadow-float"
    >
      {#if message}
        <p role="alert" class="rounded-lg bg-danger/20 px-3 py-2 text-sm text-danger-ink">
          {message}
        </p>
      {/if}
      {@render children()}
    </div>
    <p class="mt-5 text-center text-sm text-muted">{@render footer()}</p>
  </div>
</main>
