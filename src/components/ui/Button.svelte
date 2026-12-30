<script>
  import { Button } from 'bits-ui';
  import { buttonClass } from './styles.js';

  /**
   * Renders a link when it is given an `href`.
   * @type {import('bits-ui').Button.RootProps & {
   *   variant?: import('./styles.js').ButtonVariant,
   *   size?: import('./styles.js').ButtonSize
   * }}
   */
  let { variant, size, class: className, children, ...rest } = $props();
</script>

<Button.Root class={[buttonClass(variant, size), className]} {...rest}>
  {@render children?.()}
</Button.Root>
