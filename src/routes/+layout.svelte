<script>
  import '../app.css';
  import NavBar from '#components/NavBar.svelte';

  /** @type {import('./$types').LayoutProps} */
  let { data, children } = $props();
</script>

<div class="flex h-dvh w-full flex-col">
  <NavBar user={data.user} />
  {@render children()}
</div>
