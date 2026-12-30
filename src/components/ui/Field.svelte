<script>
  import Input from './Input.svelte';

  /** @type {import('svelte/elements').HTMLInputAttributes & { label: string, name: string }} */
  let { label, name, ...rest } = $props();
</script>

<div class="flex flex-col gap-1.5">
  <label for={name} class="text-sm font-medium">{label}</label>
  <Input id={name} {name} {...rest} />
</div>
