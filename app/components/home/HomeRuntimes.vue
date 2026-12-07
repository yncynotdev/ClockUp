<script setup lang="ts">
const runtimeConfig = useRuntimeConfig();

const cloudflareFeatures = [
  "Fast onboarding with no infrastructure to maintain",
  "Global edge routing close to every branch",
  "Managed updates, SSL, and cloud backups",
];

const nodeFeatures = [
  {
    label: "Run on any Linux VPS, Docker host, or local server",
    icon: "i-lucide-terminal",
  },
  {
    label: "Keep attendance records inside your own network",
    icon: "i-lucide-lock",
  },
  {
    label: "Complete ownership of runtime and database",
    icon: "i-lucide-layers",
  },
];
</script>

<template>
  <section id="runtimes" v-reveal class="scroll-mt-16 border-t border-default py-16 sm:py-24">
    <UContainer class="max-w-7xl">
      <div class="max-w-2xl">
        <p class="font-mono text-xs font-medium tracking-widest text-primary uppercase">
          DEPLOYMENT RUNTIMES
        </p>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-highlighted sm:text-4xl">
          Run in the cloud or own your stack.
        </h2>
        <p class="mt-3 text-base leading-relaxed text-toned">
          Choose the runtime that matches your team—fast managed setup on Cloudflare, or self-hosted
          ownership with Node.js.
        </p>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <!-- Cloudflare Runtime -->
        <div
          v-reveal="revealAt(0)"
          class="flex flex-col justify-between rounded-2xl border-2 border-highlighted/85 bg-elevated/95 p-6 shadow-sm sm:p-8"
        >
          <div>
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3.5">
                <div
                  class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-teal-400 ring ring-zinc-800"
                >
                  <UIcon name="i-lucide-cloud" class="size-5" />
                </div>
                <div>
                  <h3 class="text-base font-bold text-highlighted">Cloudflare Runtime</h3>
                  <p class="text-xs text-muted">Managed Cloud · Fast Setup</p>
                </div>
              </div>

              <span
                class="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary"
              >
                <span class="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                Available
              </span>
            </div>

            <p class="mt-5 text-sm leading-relaxed text-toned">
              Deployed on Cloudflare for fast setups and zero server management. Best for
              organizations that want ClockUp running in the cloud right away.
            </p>

            <ul class="mt-5 space-y-2.5">
              <li
                v-for="item in cloudflareFeatures"
                :key="item"
                class="flex items-center gap-2.5 text-sm text-default"
              >
                <UIcon name="i-lucide-check-circle-2" class="size-4 shrink-0 text-primary" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-8 flex items-center justify-between border-t border-default pt-4">
            <span class="font-mono text-[11px] tracking-wider text-muted uppercase">
              CLOUDFLARE EDGE
            </span>

            <NuxtLink
              :to="runtimeConfig.public.demo"
              target="_blank"
              class="inline-flex items-center gap-1.5 text-xs font-semibold text-highlighted transition-colors hover:text-primary"
            >
              <span>Explore cloud demo</span>
              <UIcon name="i-lucide-arrow-right" class="size-3.5" />
            </NuxtLink>
          </div>
        </div>

        <!-- Node.js Runtime -->
        <div
          v-reveal="revealAt(1)"
          class="flex flex-col justify-between rounded-2xl border border-default bg-elevated/95 p-6 shadow-xs sm:p-8"
        >
          <div>
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3.5">
                <div
                  class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-default bg-muted text-highlighted"
                >
                  <UIcon name="i-lucide-server" class="size-5" />
                </div>
                <div>
                  <h3 class="text-base font-bold text-highlighted">Node.js Runtime</h3>
                  <p class="text-xs text-muted">Self-Host or VPS · Full Ownership</p>
                </div>
              </div>

              <span
                class="inline-flex items-center rounded-full border border-default bg-muted px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-toned uppercase"
              >
                SOON
              </span>
            </div>

            <p class="mt-5 text-sm leading-relaxed text-toned">
              A portable Node.js runtime built to run on your own VPS or private server. Ideal for
              organizations that want full control and ownership of their system.
            </p>

            <ul class="mt-5 space-y-2.5">
              <li
                v-for="item in nodeFeatures"
                :key="item.label"
                class="flex items-center gap-2.5 text-sm text-toned"
              >
                <UIcon :name="item.icon" class="size-4 shrink-0 text-muted" />
                <span>{{ item.label }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-8 flex items-center justify-between border-t border-default pt-4">
            <span class="font-mono text-[11px] tracking-wider text-muted uppercase">
              NODE.JS · SELF-HOSTED
            </span>
            <span class="text-xs text-muted">Coming soon</span>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
