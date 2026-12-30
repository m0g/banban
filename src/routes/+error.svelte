<script>
  import { page } from '$app/state';
  import Button from '#components/ui/Button.svelte';
</script>

<svelte:head>
  <title>{page.error?.message} | BanBan</title>
</svelte:head>

<main class="flex grow flex-col items-center justify-center gap-2 px-4 pb-24 text-center">
  <p class="text-7xl font-black tracking-tighter text-primary-500">{page.status}</p>
  <h1 class="text-xl font-bold">{page.error?.message}</h1>
  <Button href="/" variant="secondary" class="mt-4">Back to your boards</Button>
</main>
