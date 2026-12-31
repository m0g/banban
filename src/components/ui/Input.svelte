<script>
  /** @type {import('svelte/elements').HTMLInputAttributes} */
  let { value = $bindable(), class: className, ...rest } = $props();
</script>

<!-- iOS zooms in on fields with a font size below 16px -->
<input
  bind:value
  class={[
    'h-9 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink transition-colors placeholder:text-muted hover:border-white/20 focus:border-primary-500 focus:outline-none pointer-coarse:h-11 pointer-coarse:text-base',
    className
  ]}
  {...rest}
/>
