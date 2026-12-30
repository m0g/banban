<script>
  import BoardTile from '#components/BoardTile.svelte';
  import Header from '#components/Header.svelte';
  import NewBoard from '#components/NewBoard.svelte';

  /** @type {import('./$types').PageProps} */
  let { data } = $props();
</script>

<svelte:head>
  <title>Boards | BanBan</title>
</svelte:head>

<main class="min-h-0 grow overflow-y-auto">
  <div class="mx-auto max-w-6xl py-6">
    <Header name="Boards"><NewBoard /></Header>
    {#if data.boards.length > 0}
      <div class="grid grid-cols-[repeat(auto-fill,minmax(17rem,1fr))] gap-4 px-4 py-3 sm:px-5">
        {#each data.boards as board (board.id)}
          <BoardTile {board} />
        {/each}
      </div>
    {:else}
      <div
        class="mx-4 mt-3 rounded-xl border border-dashed border-white/20 px-6 py-16 text-center sm:mx-5"
      >
        <h2 class="font-bold">No boards yet</h2>
        <p class="mt-1 text-sm text-muted">Create one to start organizing your work into lists.</p>
      </div>
    {/if}
  </div>
</main>
