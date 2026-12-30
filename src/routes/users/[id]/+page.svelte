<script>
  import UserAvatar from '#components/UserAvatar.svelte';

  /** @type {import('./$types').PageProps} */
  let { data } = $props();
</script>

<svelte:head>
  <title>Profile | BanBan</title>
</svelte:head>

<main class="flex min-h-0 grow flex-col items-center gap-5 overflow-y-auto px-4 py-[12vh]">
  <UserAvatar user={data.profile} class="size-40 text-5xl" />
  <h1 class="text-center text-2xl font-bold tracking-tight wrap-anywhere">{data.profile.name}</h1>
</main>
