<script>
  import { Button } from 'flowbite-svelte';
  import { UserAddSolid } from 'flowbite-svelte-icons';
  import ShareBoardModal from './ShareBoardModal.svelte';

  /**
   * The board can be shared from here when it is given.
   * @type {{
   *   name: string,
   *   board?: import('#lib/types.d.ts').BoardData,
   *   users?: import('#lib/types.d.ts').PublicUser[]
   * }}
   */
  let { name, board, users = [] } = $props();
  let showModal = $state(false);
</script>

<div class="z-10 flex justify-between bg-gray-700/30 p-4 backdrop-blur-sm">
  <div class="flex grow items-center justify-center">
    <h1 class="font-bold text-white">{name}</h1>
  </div>
  {#if board}
    <Button onclick={() => (showModal = true)}><UserAddSolid class="me-1 h-5 w-5" /> Share</Button>
  {/if}
</div>

{#if board}
  <ShareBoardModal bind:open={showModal} {board} {users} />
{/if}
