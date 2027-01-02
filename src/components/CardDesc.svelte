<script>
  import { refresh, sendForStatus } from '#lib/api.js';
  import TipTap from './TipTap.svelte';
  import Button from './ui/Button.svelte';

  /** @type {{ card: import('#lib/types.d.ts').CardData }} */
  let { card } = $props();
  let showForm = $state(false);
  let saving = $state(false);
  let failed = $state(false);

  // The version being edited. Someone else saved the description if it is no longer the latest.
  let version = $state(0);
  const conflict = $derived(showForm && !saving && card.descVersion !== version);

  /** @param {string} desc */
  async function onSubmit(desc) {
    if (saving || conflict) return;
    saving = true;
    failed = false;

    try {
      const status = await sendForStatus('PUT', `/cards/${card.id}`, {
        desc,
        descVersion: version
      });
      const saved = status === 200;
      failed = !saved && status !== 409;
      // After a conflict, this loads the other version, which displays the notice
      if (!failed) await refresh();
      if (saved) showForm = false;
    } finally {
      saving = false;
    }
  }

  /** @param {Event} e */
  function onOpen(e) {
    // Let the links of the description work
    if (e.target instanceof Element && e.target.closest('a')) return;
    version = card.descVersion;
    failed = false;
    showForm = true;
  }
</script>

{#if showForm}
  {#if conflict}
    <div
      role="alert"
      class="flex flex-col gap-2 rounded-lg border border-primary-500/50 bg-primary-500/10 p-3 text-sm"
    >
      <p class="font-medium">Someone else changed this description while you were editing it.</p>
      <div class="editor-prose max-h-48 overflow-y-auto rounded-lg bg-canvas px-3 py-2">
        {#if card.desc}
          <!-- eslint-disable-next-line svelte/no-at-html-tags -- sanitized in getCardView -->
          {@html card.desc}
        {:else}
          <span class="text-muted">The description is now empty.</span>
        {/if}
      </div>
      <p class="text-muted">
        Your text is still below. Add what you want to keep from this version before saving.
      </p>
      <div class="flex flex-wrap gap-1">
        <Button size="sm" onclick={() => (version = card.descVersion)}>Keep editing mine</Button>
        <Button size="sm" variant="ghost" onclick={() => (showForm = false)}>Discard mine</Button>
      </div>
    </div>
  {/if}
  <TipTap value={card.desc} {onSubmit} onCancel={() => (showForm = false)} />
  {#if failed}
    <p role="alert" class="text-sm text-danger-ink">
      The description could not be saved, please try again.
    </p>
  {/if}
{:else}
  <div
    class={[
      'editor-prose -mx-2 rounded-lg px-2 py-1 transition-colors hover:bg-white/5',
      !card.desc && 'text-muted'
    ]}
    role="button"
    tabindex="0"
    onclick={onOpen}
    onkeydown={(e) => e.key === 'Enter' && onOpen(e)}
  >
    {#if card.desc}
      <!-- eslint-disable-next-line svelte/no-at-html-tags -- sanitized in getCardView -->
      {@html card.desc}
    {:else}
      <span>Add a more detailed description…</span>
    {/if}
  </div>
{/if}
