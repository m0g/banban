<script>
  import { enhance } from '$app/forms';
  import AuthCard from '#components/AuthCard.svelte';
  import Button from '#components/ui/Button.svelte';
  import Field from '#components/ui/Field.svelte';

  /** @type {import('./$types').PageProps} */
  let { data, form } = $props();
</script>

<svelte:head>
  <title>Sign-up | BanBan</title>
</svelte:head>

<AuthCard title="Create your account" message={form?.message}>
  {#if data.disabled}
    <p>Sign-up is disabled on this server.</p>
  {:else}
    <form method="post" {@attach enhance()} class="flex flex-col gap-4">
      <Field label="Email" type="email" name="email" autocomplete="username" required />
      <Field label="Name" name="name" autocomplete="name" required maxlength={255} />
      <Field
        label="Password"
        type="password"
        name="password"
        autocomplete="new-password"
        required
        minlength={8}
        maxlength={255}
      />
      <a
        href="https://xkcd.com/936/"
        target="_blank"
        rel="noopener noreferrer"
        class="-mt-2 self-start text-sm text-muted hover:text-ink hover:underline"
      >
        How to choose a password?
      </a>
      <Button type="submit" class="mt-1">Sign up</Button>
    </form>
  {/if}
  {#snippet footer()}
    Already have an account?
    <a href="/signin" class="font-medium text-ink hover:underline">Sign in</a>
  {/snippet}
</AuthCard>
