<script setup lang="ts">
import { useCursorGlow } from "~/composables/useCursorGlow";

const props = withDefaults(
  defineProps<{
    as?: string;
    dark?: boolean;
  }>(),
  {
    as: "div",
    dark: false,
  },
);

const host = useTemplateRef<HTMLElement>("host");
const { active, onPointerMove, onPointerLeave } = useCursorGlow(host);
</script>

<template>
  <component
    :is="props.as"
    ref="host"
    class="relative isolate"
    :class="props.dark ? 'bg-dot-matrix-dark' : 'bg-dot-matrix'"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <!-- Primary teal cursor glow + illuminated dots -->
    <div
      class="pointer-events-none absolute inset-0 z-0 overflow-hidden transition-opacity duration-300"
      :class="active ? 'opacity-100' : 'opacity-0'"
      aria-hidden="true"
    >
      <div class="bg-dot-matrix-aura absolute inset-0" />
      <div
        class="absolute inset-0"
        :class="props.dark ? 'bg-dot-matrix-dark-glow' : 'bg-dot-matrix-glow'"
      />
    </div>

    <div class="relative z-10">
      <slot />
    </div>
  </component>
</template>
