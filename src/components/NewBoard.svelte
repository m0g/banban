<script>
  import Plus from '@lucide/svelte/icons/plus';
  import { enhance } from '$app/forms';
  import { stayOnPage } from '#lib/api.js';
  import Button from './ui/Button.svelte';
  import Dialog from './ui/Dialog.svelte';
  import Field from './ui/Field.svelte';

  let open = $state(false);
</script>

<Button onclick={() => (open = true)}><Plus class="size-4" /> New board</Button>

<Dialog bind:open title="New board">
  <form
    method="POST"
    action="/boards"
    class="flex flex-col gap-4"
    {@attach enhance(stayOnPage(() => (open = false)))}
  >
    <Field label="Name" name="name" placeholder="Product roadmap" required maxlength={255} />
    <Button type="submit" class="self-end">Create board</Button>
  </form>
</Dialog>
