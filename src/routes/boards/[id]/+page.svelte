<script>
  import Board from '#components/Board.svelte';

  /** @type {import('./$types').PageProps} */
  let { data } = $props();
</script>

<svelte:head>
  <title>{data.board.name} | BanBan</title>
</svelte:head>

<Board board={data.board} users={data.users} />
