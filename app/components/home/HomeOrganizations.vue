<script setup lang="ts">
const organizations = [
  {
    name: "Immaculate Conception Seminary",
    logo: "/orgs/ics-logo.jpeg",
    description:
      "Managing daily staff and community attendance with face-verified clock-ins and centralized reporting.",
  },
];
</script>

<template>
  <div id="organizations" v-reveal class="scroll-mt-24">
    <h2 class="text-2xl font-bold tracking-tight text-highlighted sm:text-3xl">
      Organizations using ClockUp
    </h2>
    <p class="mt-2 text-sm leading-relaxed text-toned sm:text-base">
      Currently deployed to manage daily attendance and verified logs.
    </p>

    <div class="mt-6 space-y-4">
      <div
        v-for="(organization, index) in organizations"
        :key="organization.name"
        v-reveal="revealAt(index)"
        class="rounded-2xl border border-default bg-elevated/95 p-6 shadow-xs transition-colors hover:border-primary/40"
      >
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-3.5">
            <NuxtImg
              :src="organization.logo"
              :alt="`${organization.name} logo`"
              class="size-11 shrink-0 rounded-xl bg-default object-contain p-1 ring ring-default"
            />
            <h3 class="text-base font-semibold text-highlighted">
              {{ organization.name }}
            </h3>
          </div>

          <UIcon name="i-lucide-arrow-up-right" class="size-4 shrink-0 text-primary" />
        </div>

        <p class="mt-4 text-sm leading-relaxed text-toned">
          {{ organization.description }}
        </p>
      </div>
    </div>
  </div>
</template>
