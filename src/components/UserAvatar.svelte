<script>
  import { hueOf } from '#lib/helpers.js';

  /**
   * @type {{
   *   user: { id: string, name: string, avatar: string | null } | null,
   *   class?: import('svelte/elements').ClassValue
   * }}
   */
  let { user, class: className = 'size-8 text-xs' } = $props();

  const initials = $derived(
    (user?.name ?? '?')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => [...word][0])
      .join('')
      .toUpperCase()
  );
</script>

{#if user?.avatar}
  <img
    src={`/images/${user.avatar}`}
    alt={user.name}
    title={user.name}
    class={['shrink-0 rounded-full object-cover', className]}
  />
{:else}
  <span
    role="img"
    aria-label={user?.name ?? 'Unknown user'}
    title={user?.name}
    style:--hue={hueOf(user?.id ?? '')}
    class={[
      'inline-flex shrink-0 items-center justify-center rounded-full bg-[oklch(0.8_0.09_var(--hue))] font-bold text-canvas select-none',
      className
    ]}
  >
    {initials}
  </span>
{/if}
