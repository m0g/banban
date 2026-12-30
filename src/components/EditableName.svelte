<script>
  import { refreshAll } from '$app/navigation';
  import { Input } from 'flowbite-svelte';
  import { send } from '#lib/api.js';
  import { clickOutside } from '#lib/helpers.js';

  /** @type {{ name: string, url: string, placeholder: string, class?: string }} */
  let { name, url, placeholder, class: className = '' } = $props();
  let showForm = $state(false);
  let draft = $state('');

  /** @param {Event} e */
  function open(e) {
    e.stopPropagation();
    draft = name;
    showForm = true;
  }

  /** @param {KeyboardEvent} e */
  function onTriggerKeydown(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault(); // do not type the key in the input
    open(e);
  }

  /** @param {SubmitEvent} e */
  async function onsubmit(e) {
    e.preventDefault();

    if (await send('PUT', url, { name: draft })) {
      await refreshAll();
      showForm = false;
    }
  }

  /** @param {KeyboardEvent} e */
  function onkeydown(e) {
    e.stopPropagation(); // not for the drag and drop zones, which move items with the keyboard
    if (e.key === 'Escape') {
      e.preventDefault(); // keep the surrounding modal open
      showForm = false;
    }
  }
</script>

{#if showForm}
  <form class="grow" {@attach clickOutside(() => (showForm = false))} {onsubmit}>
    <Input
      type="text"
      name="name"
      {placeholder}
      bind:value={draft}
      {onkeydown}
      required
      maxlength={255}
      autofocus
    />
  </form>
{:else}
  <!-- Not a <button>: svelte-dnd-action does not start dragging from form controls -->
  <div
    role="button"
    tabindex="0"
    class={['grow cursor-pointer text-left', className]}
    onclick={open}
    onkeydown={onTriggerKeydown}
  >
    {name}
  </div>
{/if}
