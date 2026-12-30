<script>
  import { Card } from 'flowbite-svelte';
  import Header from '#components/Header.svelte';
  import NewBoard from '#components/NewBoard.svelte';

  /** @type {import('./$types').PageProps} */
  let { data } = $props();
</script>

<svelte:head>
  <title>Boards | BanBan</title>
</svelte:head>

<main class="flex grow flex-col bg-linear-to-r from-amber-500 to-yellow-500">
  <Header name="Boards" />
  <div class="flex flex-wrap gap-4 p-2">
    {#each data.boards as board (board.id)}
      <Card href={`/boards/${board.id}`} class="h-48 w-72 p-6">{board.name}</Card>
    {/each}
    <NewBoard />
  </div>
</main>
