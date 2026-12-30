<script>
  import { GradientButton } from 'flowbite-svelte';
  import { CodeOutline, LetterBoldOutline } from 'flowbite-svelte-icons';

  /** @type {{ current: { editor: import('@tiptap/core').Editor } }} */
  let { current } = $props();

  const chain = () => current.editor.chain().focus();

  function setLink() {
    const url = window.prompt('URL', current.editor.getAttributes('link').href);

    if (url === null) return; // cancelled

    if (url === '') {
      chain().extendMarkRange('link').unsetLink().run();
    } else {
      chain().extendMarkRange('link').setLink({ href: url }).run();
    }
  }
</script>

{#snippet button(
  /** @type {string} */ label,
  /** @type {boolean} */ active,
  /** @type {() => void} */ onclick,
  /** @type {import('svelte').Snippet} */ content
)}
  <GradientButton size="xs" color="cyan" outline={!active} aria-label={label} {onclick}>
    {@render content()}
  </GradientButton>
{/snippet}

{#snippet h1()}H1{/snippet}
{#snippet h2()}H2{/snippet}
{#snippet paragraph()}P{/snippet}
{#snippet bold()}<LetterBoldOutline />{/snippet}
{#snippet strike()}<span class="line-through">S</span>{/snippet}
{#snippet link()}Link{/snippet}
{#snippet code()}<CodeOutline />{/snippet}

<div class="flex flex-row gap-4 border-b px-4 py-2">
  {@render button(
    'Heading 1',
    current.editor.isActive('heading', { level: 1 }),
    () => chain().toggleHeading({ level: 1 }).run(),
    h1
  )}
  {@render button(
    'Heading 2',
    current.editor.isActive('heading', { level: 2 }),
    () => chain().toggleHeading({ level: 2 }).run(),
    h2
  )}
  {@render button(
    'Paragraph',
    current.editor.isActive('paragraph'),
    () => chain().setParagraph().run(),
    paragraph
  )}
  {@render button('Bold', current.editor.isActive('bold'), () => chain().toggleBold().run(), bold)}
  {@render button(
    'Strikethrough',
    current.editor.isActive('strike'),
    () => chain().toggleStrike().run(),
    strike
  )}
  {@render button('Link', current.editor.isActive('link'), setLink, link)}
  {@render button(
    'Code block',
    current.editor.isActive('codeBlock'),
    () => chain().toggleCodeBlock().run(),
    code
  )}
</div>
