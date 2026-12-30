<script>
  import Header from '#components/Header.svelte';
  import UserAvatar from '#components/UserAvatar.svelte';

  /** @type {import('./$types').PageProps} */
  let { data } = $props();
</script>

<svelte:head>
  <title>Profile | BanBan</title>
</svelte:head>

<main class="flex grow flex-col bg-linear-to-r from-lime-500 to-green-500">
  <Header name={data.profile.name} />
  <div class="flex justify-center py-10">
    <UserAvatar user={data.profile} class="h-48 w-48" />
  </div>
</main>
