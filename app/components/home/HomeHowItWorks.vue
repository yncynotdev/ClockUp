<script setup lang="ts">
const runtimeConfig = useRuntimeConfig();

const bucketUrl = computed(() => runtimeConfig.public.bucket?.trim() || "");
const clip = computed(() =>
  bucketUrl.value ? `${bucketUrl.value}/landing_page/attendance-demo.mp4` : "",
);

const activeStep = ref(0);
const videoError = ref(false);
const showVideo = computed(() => Boolean(clip.value) && !videoError.value);

const steps = [
  {
    title: "Take a picture",
    description: "The employee takes a face photo using the attendance camera.",
  },
  {
    title: "Select your name",
    description: "Find your name quickly with instant search and department filters.",
  },
  {
    title: "Choose clock in or out",
    description: "Pick whether you are clocking in for a shift or clocking out.",
  },
  {
    title: "Submit attendance",
    description: "ClockUp records the attendance and marks whether the attempt was verified.",
  },
];

const currentStepLabel = computed(() => {
  const num = String(activeStep.value + 1).padStart(2, "0");
  const title = steps[activeStep.value]?.title ?? "";
  return `STEP ${num} · ${title.toUpperCase()}`;
});
</script>

<template>
  <AppDotMatrix
    id="how-it-works"
    v-reveal
    as="section"
    dark
    class="scroll-mt-16 border-y border-zinc-800/80 py-16 text-zinc-100 sm:py-24"
  >
    <UContainer class="max-w-7xl">
      <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-xl">
          <p class="font-mono text-xs font-medium tracking-widest text-teal-400 uppercase">
            WORKFLOW
          </p>
          <h2 class="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Four steps to a verified log.
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            A custom browser-based system with zero installation—just a simple four-step process for
            recording attendance.
          </p>
        </div>

        <p class="font-mono text-xs text-zinc-400">Custom deployment · Browser-ready</p>
      </div>

      <!-- Video walkthrough frame -->
      <div class="mt-10 overflow-hidden rounded-2xl border border-zinc-800 bg-[#0b100e] shadow-2xl">
        <div
          class="flex items-center justify-between gap-3 border-b border-zinc-800/90 px-4 py-3 font-mono text-[11px]"
        >
          <div class="flex items-center gap-2 text-zinc-300">
            <span class="size-2 rounded-full bg-teal-400" aria-hidden="true" />
            <span>{{ currentStepLabel }}</span>
          </div>
          <span class="text-zinc-500">
            00:45 · {{ showVideo ? "ATTENDANCE DEMO" : "VIDEO PLACEHOLDER" }}
          </span>
        </div>

        <div class="relative aspect-video w-full bg-[#060908]">
          <video
            v-if="showVideo"
            autoplay
            muted
            loop
            playsinline
            controls
            preload="metadata"
            class="h-full w-full object-cover"
            @error="videoError = true"
          >
            <source :src="clip" type="video/mp4" />
          </video>

          <div
            v-else
            class="relative flex h-full w-full flex-col items-center justify-center p-6 text-center"
          >
            <!-- Frame corner markers -->
            <span
              class="pointer-events-none absolute top-5 left-5 size-5 border-t border-l border-zinc-700"
              aria-hidden="true"
            />
            <span
              class="pointer-events-none absolute top-5 right-5 size-5 border-t border-r border-zinc-700"
              aria-hidden="true"
            />
            <span
              class="pointer-events-none absolute bottom-5 left-5 size-5 border-b border-l border-zinc-700"
              aria-hidden="true"
            />
            <span
              class="pointer-events-none absolute bottom-5 right-5 size-5 border-b border-r border-zinc-700"
              aria-hidden="true"
            />

            <div
              class="flex size-12 items-center justify-center rounded-full bg-teal-400 text-zinc-950 shadow-lg shadow-teal-500/25"
            >
              <UIcon name="i-lucide-play" class="size-5 translate-x-0.5" />
            </div>

            <p class="mt-4 text-sm font-semibold text-white">Workflow video walkthrough</p>
            <p class="mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400">
              Placeholder frame for your ClockUp screen recording showing face capture, name search,
              clock-in/out, and verification.
            </p>
          </div>
        </div>
      </div>

      <!-- 4 steps row -->
      <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          v-for="(step, index) in steps"
          :key="step.title"
          v-reveal="revealAt(index)"
          type="button"
          class="rounded-xl border p-5 text-left transition-colors cursor-pointer"
          :class="
            activeStep === index
              ? 'border-teal-500/70 bg-teal-950/20'
              : 'border-zinc-800 bg-[#0d1210] hover:border-zinc-700'
          "
          @click="activeStep = index"
        >
          <span
            class="font-mono text-xs font-medium"
            :class="activeStep === index ? 'text-teal-400' : 'text-zinc-500'"
          >
            {{ String(index + 1).padStart(2, "0") }}
          </span>
          <h3 class="mt-2.5 text-sm font-semibold text-white">
            {{ step.title }}
          </h3>
          <p class="mt-1.5 text-xs leading-relaxed text-zinc-400">
            {{ step.description }}
          </p>
        </button>
      </div>
    </UContainer>
  </AppDotMatrix>
</template>
