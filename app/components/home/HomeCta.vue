<script setup lang="ts">
const runtimeConfig = useRuntimeConfig();
</script>

<template>
  <section v-reveal class="border-t border-default py-14 sm:py-20">
    <UContainer class="max-w-7xl">
      <div class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div class="max-w-xl">
          <h2 class="text-2xl font-bold tracking-tight text-highlighted sm:text-3xl">
            See ClockUp in action.
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-toned sm:text-base">
            Explore the demo and see how ClockUp handles the attendance workflow from camera check
            to export.
          </p>
        </div>

        <UButton
          label="Open demo"
          color="neutral"
          variant="solid"
          size="lg"
          :to="runtimeConfig.public.demo"
          target="_blank"
          icon="i-lucide-play"
          class="shrink-0 font-medium"
        />
      </div>
    </UContainer>
  </section>
</template>
