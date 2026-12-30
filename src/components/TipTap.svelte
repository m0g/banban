<script>
  import { Editor } from '@tiptap/core';
  import StarterKit from '@tiptap/starter-kit';
  import { onMount } from 'svelte';
  import TipTapToolbar from './TipTapToolbar.svelte';
  import Button from './ui/Button.svelte';

  /** @type {{ value: string, onSubmit: (html: string) => void, onCancel: () => void }} */
  let { value, onSubmit, onCancel } = $props();

  /** @type {HTMLElement | undefined} */
  let element = $state();
  // Wrapped so that a new object, created on each transaction, updates the toolbar
  let current = $state.raw(/** @type {{ editor: Editor } | null} */ (null));

  onMount(() => {
    const editor = new Editor({
      element,
      extensions: [StarterKit],
      editorProps: { attributes: { class: 'editor-prose min-h-24 px-3 py-2' } },
      content: value,
      onTransaction: ({ editor, transaction }) => {
        // Unmounting a focused editor blurs it while Svelte is rendering, when state cannot change
        if (transaction.getMeta('blur')) return;
        current = { editor };
      }
    });
    current = { editor };
    editor.commands.focus();

    return () => editor.destroy();
  });

  function submit() {
    if (!current) return;
    onSubmit(current.editor.isEmpty ? '' : current.editor.getHTML());
  }

  /** @param {KeyboardEvent} e */
  function onkeydown(e) {
    if (e.key === 'Escape') {
      e.preventDefault(); // keep the surrounding modal open
      e.stopPropagation();
      onCancel();
    } else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      e.stopPropagation();
      submit();
    }
  }
</script>

<div class="flex flex-col gap-2">
  <div
    class="rounded-lg border border-line bg-canvas focus-within:border-primary-500"
    role="presentation"
    onkeydowncapture={onkeydown}
  >
    {#if current}
      <TipTapToolbar {current} />
    {/if}
    <div bind:this={element}></div>
  </div>
  <div class="flex gap-1">
    <Button size="sm" onclick={submit}>Save</Button>
    <Button size="sm" variant="ghost" onclick={onCancel}>Cancel</Button>
  </div>
</div>
