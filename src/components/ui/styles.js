// Class names shared by our components and the triggers of bits-ui

const BUTTON =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-colors select-none disabled:pointer-events-none disabled:opacity-50';

const VARIANTS = {
  primary: 'bg-primary-500 text-canvas hover:bg-primary-400',
  secondary: 'bg-raised text-ink shadow-card hover:bg-hover',
  ghost: 'text-muted hover:bg-white/10 hover:text-ink aria-expanded:bg-white/10',
  danger: 'bg-danger text-white hover:brightness-115',
  'danger-ghost': 'text-danger-ink hover:bg-danger/25'
};

// Larger on touch screens, where fingers need bigger targets
const SIZES = {
  sm: 'h-8 px-3 text-sm pointer-coarse:h-10',
  md: 'h-9 px-4 text-sm pointer-coarse:h-11',
  icon: 'size-8 pointer-coarse:size-10'
};

/**
 * @typedef {keyof typeof VARIANTS} ButtonVariant
 * @typedef {keyof typeof SIZES} ButtonSize
 */

/** @param {ButtonVariant} [variant] @param {ButtonSize} [size] */
export const buttonClass = (variant = 'primary', size = 'md') =>
  `${BUTTON} ${VARIANTS[variant]} ${SIZES[size]}`;

const POP = 'data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in';

export const overlayClass =
  'fixed inset-0 z-50 bg-black/60 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in';

export const dialogClass = `fixed left-1/2 z-50 w-[calc(100%-1.5rem)] -translate-x-1/2 overflow-y-auto rounded-2xl border border-line bg-surface shadow-float outline-none ${POP}`;

export const floatingClass = `z-60 rounded-xl border border-line bg-raised shadow-float outline-none ${POP}`;

export const menuClass = `${floatingClass} min-w-52 p-1.5 text-sm`;

export const menuItemClass =
  'flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 outline-none pointer-coarse:py-3 select-none data-disabled:cursor-default data-disabled:opacity-50 data-highlighted:bg-white/10';
