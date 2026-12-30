<script>
  import { Button, Input, Label } from 'flowbite-svelte';
  import Dropzone from '#components/Dropzone.svelte';
  import Header from '#components/Header.svelte';

  /** @type {import('./$types').PageProps} */
  let { data } = $props();
</script>

<svelte:head>
  <title>Settings | BanBan</title>
</svelte:head>

<main class="flex grow flex-col bg-linear-to-r from-lime-500 to-green-500">
  <Header name="Settings" />
  <div class="flex grow place-content-center py-10">
    <div class="flex flex-col gap-2">
      {#if data.user.avatar}
        <img src={`/images/${data.user.avatar}`} alt="profile" class="w-96" />
      {/if}
      <Dropzone action="?/avatar" />
      <form action="?/name" method="POST" class="flex flex-col gap-2">
        <div>
          <Label for="name">Your name</Label>
          <Input id="name" name="name" value={data.user.name} required maxlength={255} />
        </div>
        <div>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </div>
  </div>
</main>
