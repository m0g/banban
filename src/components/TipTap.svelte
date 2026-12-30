<script>
  import { Editor } from '@tiptap/core';
  import StarterKit from '@tiptap/starter-kit';
  import { Button } from 'flowbite-svelte';
  import { onMount } from 'svelte';
  import TipTapToolbar from './TipTapToolbar.svelte';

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
      editorProps: { attributes: { class: 'editor-prose mx-4 my-2' } },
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

<div class="rounded-lg border-2" role="presentation" onkeydowncapture={onkeydown}>
  {#if current}
    <TipTapToolbar {current} />
  {/if}
  <div bind:this={element}></div>
</div>
<div class="flex flex-row gap-4">
  <Button onclick={submit}>Save</Button>
  <Button color="alternative" onclick={onCancel}>Cancel</Button>
</div>
