<script setup lang="ts">
const runtimeConfig = useRuntimeConfig();

const highlights = [
  { label: "Reduces buddy-punching", icon: "i-lucide-shield-check" },
  { label: "PDF & Excel exports", icon: "i-lucide-file-spreadsheet" },
  { label: "Centralized cloud records", icon: "i-lucide-cloud" },
];
</script>

<template>
  <section v-reveal class="relative py-14 sm:py-20 lg:py-24">
    <UContainer class="max-w-7xl">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <!-- Left copy & CTAs -->
        <div class="lg:col-span-6">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
          >
            <span class="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span>Face-verified · Zero biometric storage</span>
          </div>

          <h1
            class="mt-6 font-display text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-highlighted uppercase sm:text-5xl xl:text-[3.4rem]"
          >
            Ditch your
            <br />
            bundy clock.
          </h1>

          <p class="mt-5 max-w-xl text-base leading-relaxed text-toned sm:text-lg">
            Simplify attendance with fast, reliable clock-ins and clock-outs powered by face-based
            verification. Built for organizations ready to move beyond manual tracking.
          </p>

          <div class="mt-7 flex flex-wrap items-center gap-3">
            <UButton
              label="Open demo"
              color="neutral"
              variant="solid"
              size="lg"
              :to="runtimeConfig.public.demo"
              target="_blank"
              icon="i-lucide-camera"
              class="font-medium"
            />

            <UButton
              label="How it works"
              color="neutral"
              variant="outline"
              size="lg"
              to="#how-it-works"
              class="bg-elevated/80 font-medium"
            />
          </div>

          <ul
            class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-default pt-6"
          >
            <li
              v-for="item in highlights"
              :key="item.label"
              class="inline-flex items-center gap-1.5 text-xs font-medium text-muted"
            >
              <UIcon :name="item.icon" class="size-3.5 text-primary shrink-0" />
              <span>{{ item.label }}</span>
            </li>
          </ul>
        </div>

        <!-- Right interactive kiosk preview -->
        <div class="lg:col-span-6">
          <HomeKioskPreview />
        </div>
      </div>
    </UContainer>
  </section>
</template>
