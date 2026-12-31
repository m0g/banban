<script>
  import Bold from '@lucide/svelte/icons/bold';
  import Code from '@lucide/svelte/icons/code';
  import Heading1 from '@lucide/svelte/icons/heading-1';
  import Heading2 from '@lucide/svelte/icons/heading-2';
  import Link from '@lucide/svelte/icons/link';
  import Pilcrow from '@lucide/svelte/icons/pilcrow';
  import Strikethrough from '@lucide/svelte/icons/strikethrough';
  import { Popover } from 'bits-ui';
  import Button from './ui/Button.svelte';
  import Input from './ui/Input.svelte';
  import { floatingClass } from './ui/styles.js';

  /** @type {{ current: { editor: import('@tiptap/core').Editor } }} */
  let { current } = $props();
  let linkOpen = $state(false);
  let url = $state('');

  const chain = () => current.editor.chain().focus();

  const buttons = $derived([
    {
      label: 'Heading 1',
      Icon: Heading1,
      active: current.editor.isActive('heading', { level: 1 }),
      onclick: () => chain().toggleHeading({ level: 1 }).run()
    },
    {
      label: 'Heading 2',
      Icon: Heading2,
      active: current.editor.isActive('heading', { level: 2 }),
      onclick: () => chain().toggleHeading({ level: 2 }).run()
    },
    {
      label: 'Paragraph',
      Icon: Pilcrow,
      active: current.editor.isActive('paragraph'),
      onclick: () => chain().setParagraph().run()
    },
    {
      label: 'Bold',
      Icon: Bold,
      active: current.editor.isActive('bold'),
      onclick: () => chain().toggleBold().run()
    },
    {
      label: 'Strikethrough',
      Icon: Strikethrough,
      active: current.editor.isActive('strike'),
      onclick: () => chain().toggleStrike().run()
    },
    {
      label: 'Code block',
      Icon: Code,
      active: current.editor.isActive('codeBlock'),
      onclick: () => chain().toggleCodeBlock().run()
    }
  ]);

  /** @param {boolean} active */
  const toggleClass = (active) => [
    'inline-flex size-8 items-center justify-center rounded-md transition-colors pointer-coarse:size-10',
    active ? 'bg-white/15 text-ink' : 'text-muted hover:bg-white/10 hover:text-ink'
  ];

  /** @param {boolean} open */
  function onLinkOpenChange(open) {
    if (open) url = current.editor.getAttributes('link').href ?? '';
  }

  /** @param {SubmitEvent} e */
  function onLinkSubmit(e) {
    e.preventDefault();
    const href = url.trim();
    const link = chain().extendMarkRange('link');
    (href ? link.setLink({ href }) : link.unsetLink()).run();
    linkOpen = false;
  }
</script>

<div class="flex flex-wrap gap-0.5 border-b border-line p-1" role="toolbar" aria-label="Formatting">
  {#each buttons as { label, Icon, active, onclick } (label)}
    <button
      type="button"
      class={toggleClass(active)}
      aria-label={label}
      aria-pressed={active}
      title={label}
      {onclick}
    >
      <Icon class="size-4" />
    </button>
  {/each}
  <Popover.Root bind:open={linkOpen} onOpenChange={onLinkOpenChange}>
    <Popover.Trigger
      class={toggleClass(current.editor.isActive('link'))}
      aria-label="Link"
      title="Link"
    >
      <Link class="size-4" />
    </Popover.Trigger>
    <Popover.Portal>
      <!-- The editor takes the focus back by itself -->
      <Popover.Content
        class={[floatingClass, 'w-80 max-w-[calc(100vw-1.5rem)] p-3']}
        align="start"
        sideOffset={6}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          current.editor.commands.focus();
        }}
      >
        <form class="flex gap-2" onsubmit={onLinkSubmit}>
          <Input
            type="text"
            inputmode="url"
            placeholder="https://"
            aria-label="Link address, empty to remove the link"
            bind:value={url}
          />
          <Button type="submit">Apply</Button>
        </form>
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
</div>
