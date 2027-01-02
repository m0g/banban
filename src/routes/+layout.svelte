<script>
  import '../app.css';
  import { page } from '$app/state';
  import NavBar from '#components/NavBar.svelte';
  import { connect } from '#lib/live.svelte.js';

  /** @type {import('./$types').LayoutProps} */
  let { data, children } = $props();

  // Here rather than in the board, which is created again when a card is opened
  const boardId = $derived(page.data.board?.id);
  $effect(() => (boardId ? connect(boardId) : undefined));
</script>

<div class="flex h-dvh w-full flex-col">
  <NavBar user={data.user} />
  {@render children()}
</div>
