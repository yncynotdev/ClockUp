<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const appConfig = useAppConfig();
const runtimeConfig = useRuntimeConfig();

const navigation: NavigationMenuItem[] = [
  { label: "Features", to: "/#features", exactHash: true },
  { label: "How it works", to: "/#how-it-works", exactHash: true },
  { label: "Organizations", to: "/#organizations", exactHash: true },
  { label: "Runtimes", to: "/#runtimes", exactHash: true },
  { label: "Changelog", to: "/changelog" },
];
</script>

<template>
  <UHeader
    :ui="{
      root: 'bg-default/80 backdrop-blur-md border-b border-default',
      container: 'max-w-7xl',
    }"
  >
    <template #title>
      <div class="flex items-center gap-2.5">
        <NuxtLink to="/" class="flex items-center gap-2.5 group">
          <NuxtImg
            src="/icon-180x180.png"
            alt="ClockUp"
            class="size-8 rounded-lg ring ring-default transition-transform group-hover:scale-105"
          />
          <span class="font-display text-lg tracking-tight text-highlighted">ClockUp</span>
        </NuxtLink>

        <UBadge
          color="neutral"
          variant="outline"
          size="sm"
          class="font-mono text-[11px] rounded-md"
        >
          {{ appConfig.version }}
        </UBadge>
      </div>
    </template>

    <UNavigationMenu :items="navigation" variant="link" />

    <template #right>
      <UColorModeButton />

      <UTooltip text="Open on GitHub" :kbds="['meta', 'G']" class="hidden sm:flex">
        <UButton
          color="neutral"
          variant="ghost"
          to="https://github.com/yncynotdev/ClockUp"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
        />
      </UTooltip>

      <UButton
        label="Open demo"
        color="neutral"
        variant="solid"
        :to="runtimeConfig.public.demo"
        target="_blank"
        class="hidden sm:inline-flex font-medium"
      />
    </template>

    <template #body>
      <UNavigationMenu :items="navigation" orientation="vertical" class="-mx-2.5" />

      <div class="mt-4 flex flex-col gap-2 border-t border-default pt-4">
        <UButton
          label="Open demo"
          color="neutral"
          variant="solid"
          :to="runtimeConfig.public.demo"
          target="_blank"
          trailing-icon="i-lucide-external-link"
          block
        />
        <UButton
          label="GitHub"
          color="neutral"
          variant="outline"
          to="https://github.com/yncynotdev/ClockUp"
          target="_blank"
          icon="i-simple-icons-github"
          block
        />
      </div>
    </template>
  </UHeader>
</template>
