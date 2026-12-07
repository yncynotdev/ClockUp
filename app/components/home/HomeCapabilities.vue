<script setup lang="ts">
const capabilities = [
  {
    title: "Fast clock-in and clock-out",
    description:
      "A straightforward attendance flow that lets employees clock in and out with minimal steps.",
    icon: "i-lucide-zap",
  },
  {
    title: "Face-detection check",
    description:
      "Verifies who is clocking in and reduces buddy-punching without storing biometric data.",
    icon: "i-lucide-scan-face",
  },
  {
    title: "Organization workflow",
    description:
      "Attendance records are organized around the schedules, members, and workflows of each organization.",
    icon: "i-lucide-network",
  },
  {
    title: "Verified states",
    description:
      "Clear attendance statuses make it easier for administrators to review and manage records.",
    icon: "i-lucide-badge-check",
  },
  {
    title: "File Exports",
    description:
      "Generate PDF and Excel reports directly from attendance records for payroll and compliance.",
    icon: "i-lucide-download",
  },
  {
    title: "Centralized System",
    description: "Access attendance data from anywhere through a centralized cloud-based system.",
    icon: "i-lucide-globe",
  },
];
</script>

<template>
  <section id="features" v-reveal class="relative scroll-mt-16 py-16 sm:py-24">
    <span id="about" class="sr-only" aria-hidden="true" />

    <UContainer class="max-w-7xl">
      <div class="max-w-2xl">
        <h2 class="text-3xl font-bold tracking-tight text-highlighted sm:text-4xl">
          Attendance that feels
          <br class="hidden sm:inline" />
          simple, not intimidating.
        </h2>
        <p class="mt-3 text-base leading-relaxed text-toned">
          ClockUp helps organizations manage clock-ins, clock-outs, and attendance records while
          reducing buddy-punching.
        </p>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(item, index) in capabilities"
          :key="item.title"
          v-reveal="revealAt(index)"
          class="group rounded-2xl border border-default bg-elevated/95 p-6 shadow-xs transition-colors hover:border-primary/40"
        >
          <div
            class="flex size-9 items-center justify-center rounded-lg border border-default bg-muted text-highlighted transition-colors group-hover:border-primary/30 group-hover:text-primary"
          >
            <UIcon :name="item.icon" class="size-4" />
          </div>

          <h3 class="mt-4 text-base font-semibold text-highlighted">
            {{ item.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-toned">
            {{ item.description }}
          </p>
        </div>
      </div>
    </UContainer>
  </section>
</template>
