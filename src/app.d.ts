import type { DndEvent } from 'svelte-dnd-action';
import type { SessionUser } from '#lib/server/session.js';

declare global {
  namespace App {
    interface Locals {
      user: SessionUser | null;
      sessionId: string | null;
    }
  }
}

declare module 'svelte/elements' {
  // Dispatched by svelte-dnd-action. The item type depends on the zone.
  interface HTMLAttributes<T> {
    onconsider?: (event: CustomEvent<DndEvent<any>> & { target: EventTarget & T }) => void;
    onfinalize?: (event: CustomEvent<DndEvent<any>> & { target: EventTarget & T }) => void;
  }
}

export {};
