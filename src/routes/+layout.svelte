<script>
  import '../app.css';
  import { dev } from '$app/env';
  import NavBar from '#components/NavBar.svelte';

  /** @type {import('./$types').LayoutProps} */
  let { data, children } = $props();
</script>

<div class={['flex h-screen w-full flex-col', dev && 'border-4 border-red-500']}>
  <NavBar user={data.user} />
  {@render children()}
</div>
