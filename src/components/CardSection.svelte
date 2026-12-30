<script>
  /**
   * @type {{
   *   Icon: import('svelte').Component<{ class?: string }>,
   *   title: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { Icon, title, children } = $props();
</script>

<section class="flex flex-col gap-3">
  <h3 class="flex items-center gap-2.5 font-bold">
    <Icon class="size-4.5 text-muted" />
    {title}
  </h3>
  <div class="flex flex-col gap-3 sm:pl-7">{@render children()}</div>
</section>
