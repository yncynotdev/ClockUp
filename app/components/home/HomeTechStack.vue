<script setup lang="ts">
const techstack = [
  {
    name: "Nuxt",
    icon: "simple-icons:nuxt",
    description: "Full-stack Vue web application",
  },
  {
    name: "Hono",
    icon: "simple-icons:hono",
    description: "Lightweight API across modern runtimes",
  },
  {
    name: "TypeScript",
    icon: "simple-icons:typescript",
    description: "End-to-end typed reliability",
  },
  {
    name: "PostgreSQL",
    icon: "simple-icons:postgresql",
    description: "Relational attendance & org storage",
  },
  {
    name: "Cloudflare",
    icon: "simple-icons:cloudflare",
    description: "Global edge infrastructure",
  },
];
</script>

<template>
  <div id="powered-by" v-reveal class="scroll-mt-24">
    <h2 class="text-2xl font-bold tracking-tight text-highlighted sm:text-3xl">
      Built with modern infrastructure
    </h2>
    <p class="mt-2 text-sm leading-relaxed text-toned sm:text-base">
      Fast, typed, and globally distributed close to the organizations it serves.
    </p>

    <div
      class="mt-6 divide-y divide-default overflow-hidden rounded-2xl border border-default bg-elevated/95 shadow-xs"
    >
      <div
        v-for="(stack, index) in techstack"
        :key="stack.name"
        v-reveal="revealAt(index)"
        class="flex flex-col gap-1.5 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
      >
        <div class="flex items-center gap-3">
          <div
            class="flex size-8 shrink-0 items-center justify-center rounded-lg border border-default bg-muted text-highlighted"
          >
            <UIcon :name="stack.icon" class="size-4" />
          </div>
          <span class="text-sm font-semibold text-highlighted">{{ stack.name }}</span>
        </div>

        <span class="text-xs text-muted sm:text-right">
          {{ stack.description }}
        </span>
      </div>
    </div>
  </div>
</template>
