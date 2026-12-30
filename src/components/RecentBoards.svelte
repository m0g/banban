<script>
  import { Button, Dropdown, DropdownItem } from 'flowbite-svelte';
  import { ChevronDownOutline } from 'flowbite-svelte-icons';

  /** @type {{ boards: { id: string, name: string }[] }} */
  let { boards } = $props();
</script>

<Button size="xs" color="alternative">
  Recent <ChevronDownOutline class="ms-2 h-5 w-5 text-white dark:text-white" />
</Button>
<Dropdown simple class="min-w-28 rounded-lg border border-gray-500">
  {#each boards as board (board.id)}
    <DropdownItem href={`/boards/${board.id}`}>{board.name}</DropdownItem>
  {/each}
</Dropdown>
