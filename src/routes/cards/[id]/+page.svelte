<script>
  import Board from '#components/Board.svelte';

  /** @type {import('./$types').PageProps} */
  let { data } = $props();
</script>

<svelte:head>
  <title>{data.card.name} on {data.board.name} | BanBan</title>
</svelte:head>

<Board board={data.board} users={data.users} card={data.card} user={data.user} />
