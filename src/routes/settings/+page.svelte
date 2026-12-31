<script>
  import { enhance } from '$app/forms';
  import Dropzone from '#components/Dropzone.svelte';
  import Header from '#components/Header.svelte';
  import Button from '#components/ui/Button.svelte';
  import Field from '#components/ui/Field.svelte';
  import UserAvatar from '#components/UserAvatar.svelte';

  /** @type {import('./$types').PageProps} */
  let { data } = $props();
  let saved = $state(false);
</script>

<svelte:head>
  <title>Settings | BanBan</title>
</svelte:head>

<main class="min-h-0 grow overflow-y-auto">
  <div class="mx-auto max-w-xl py-6">
    <Header name="Settings" />
    <div class="flex flex-col gap-4 px-4 py-3 sm:px-5">
      <section class="flex items-center gap-5 rounded-xl border border-line bg-surface p-5">
        <UserAvatar user={data.user} class="size-20 text-2xl" />
        <div class="flex min-w-0 grow flex-col gap-2">
          <h2 class="text-sm font-medium">Profile picture</h2>
          <Dropzone
            action="?/avatar"
            label="Drop an image here, or click to browse"
            touchLabel="Choose an image"
          />
        </div>
      </section>
      <form
        action="?/name"
        method="POST"
        class="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5"
        oninput={() => (saved = false)}
        {@attach enhance(() => async ({ result, update }) => {
          await update({ reset: false });
          saved = result.type === 'success';
        })}
      >
        <Field label="Your name" name="name" value={data.user.name} required maxlength={255} />
        <div class="flex items-center gap-3">
          <Button type="submit">Save</Button>
          <span role="status" class="text-sm text-success">{saved ? 'Saved' : ''}</span>
        </div>
      </form>
    </div>
  </div>
</main>
