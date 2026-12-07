<script setup lang="ts">
const links = [
  { label: "About", to: "/#about" },
  { label: "How It Works?", to: "/#how-it-works" },
  { label: "Organizations", to: "/#organizations" },
  { label: "Runtimes", to: "/#runtimes" },
  { label: "Changelog", to: "/changelog" },
  { label: "Terms", to: "/policy/terms-of-service" },
  { label: "Privacy", to: "/policy/privacy-policy" },
];
</script>

<template>
  <footer class="border-t border-default bg-default/90 backdrop-blur-sm">
    <UContainer class="max-w-7xl py-8">
      <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <NuxtLink to="/" class="font-display text-sm tracking-tight text-highlighted">
            ClockUp
          </NuxtLink>
          <p class="mt-1 text-xs text-muted">
            All Rights Reserved. © {{ new Date().getFullYear() }} yncynotdev · Made possible with
            the support of Rom Jerico Reyes
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <NuxtLink
            v-for="item in links"
            :key="item.label"
            :to="item.to"
            class="text-xs text-muted transition-colors hover:text-highlighted"
          >
            {{ item.label }}
          </NuxtLink>

          <UButton
            color="neutral"
            variant="ghost"
            size="xs"
            to="https://github.com/yncynotdev/ClockUp"
            target="_blank"
            icon="i-simple-icons-github"
            aria-label="GitHub"
          />
        </div>
      </div>
    </UContainer>
  </footer>
</template>
