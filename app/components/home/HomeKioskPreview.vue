<script setup lang="ts">
type ClockAction = "in" | "out";

const members = ["Marco Santos", "Elena Reyes", "Daniel Cruz"];
const selectedMember = ref(members[0]!);
const action = ref<ClockAction>("in");
const cameraActive = ref(false);
const submitted = ref(false);
const clockText = ref("08:02:14 AM");

let submitTimer: ReturnType<typeof setTimeout> | undefined;

// Live clock timer intentionally paused so the kiosk preview renders a deterministic time.
// let clockTimer: ReturnType<typeof setInterval> | undefined;
// function formatTime(date: Date): string {
//   return date.toLocaleTimeString("en-US", {
//     hour: "2-digit",
//     minute: "2-digit",
//     second: "2-digit",
//     hour12: true,
//   });
// }
// onMounted(() => {
//   clockText.value = formatTime(new Date());
//   clockTimer = setInterval(() => {
//     clockText.value = formatTime(new Date());
//   }, 1000);
// });

function submitPreview() {
  submitted.value = true;
  if (submitTimer) clearTimeout(submitTimer);
  submitTimer = setTimeout(() => {
    submitted.value = false;
  }, 2000);
}

onBeforeUnmount(() => {
  // if (clockTimer) clearInterval(clockTimer);
  if (submitTimer) clearTimeout(submitTimer);
});
</script>

<template>
  <div
    class="relative mx-auto w-full max-w-md rounded-2xl border border-zinc-800 bg-[#090b0a] p-5 text-zinc-100 shadow-2xl shadow-black/25 dark:border-zinc-800/90"
  >
    <!-- Kiosk header -->
    <div class="border-b border-zinc-800/90 pb-3.5">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5">
          <NuxtImg
            src="/icon-180x180.png"
            alt="ClockUp"
            class="size-6 rounded-md bg-teal-400/15 object-cover"
          />
          <span class="font-display text-sm tracking-wide text-white uppercase">ClockUp</span>
        </div>

        <span class="font-mono text-[11px] tabular-nums text-zinc-400">{{ clockText }}</span>
      </div>

      <p class="mt-1.5 text-xs text-zinc-400">Please fill out all fields required</p>
    </div>

    <!-- Form body -->
    <div class="mt-4 space-y-3.5">
      <div>
        <span class="mb-1.5 block text-xs font-medium text-zinc-300">Image</span>

        <!-- Camera viewfinder -->
        <div
          class="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#121413]"
        >
          <span
            class="pointer-events-none absolute top-4 left-4 size-4 border-t-2 border-l-2 border-teal-400/80"
            aria-hidden="true"
          />
          <span
            class="pointer-events-none absolute top-4 right-4 size-4 border-t-2 border-r-2 border-teal-400/80"
            aria-hidden="true"
          />
          <span
            class="pointer-events-none absolute bottom-4 left-4 size-4 border-b-2 border-l-2 border-teal-400/80"
            aria-hidden="true"
          />
          <span
            class="pointer-events-none absolute bottom-4 right-4 size-4 border-b-2 border-r-2 border-teal-400/80"
            aria-hidden="true"
          />

          <div
            v-if="cameraActive"
            class="flex h-full flex-col items-center justify-center gap-1.5 text-teal-400/80"
          >
            <UIcon name="i-lucide-scan-face" class="size-8" />
            <span class="font-mono text-[11px]">Camera preview active</span>
          </div>
        </div>

        <button
          type="button"
          class="mt-2.5 flex w-full items-center justify-center gap-2 rounded-lg border border-teal-500/70 bg-transparent px-3 py-2 text-xs font-medium text-teal-400 transition-colors hover:bg-teal-500/10 cursor-pointer"
          @click="cameraActive = !cameraActive"
        >
          <UIcon name="i-lucide-camera" class="size-3.5" />
          <span>{{ cameraActive ? "Close Camera" : "Open Camera" }}</span>
        </button>
      </div>

      <!-- Member select -->
      <div>
        <label for="kiosk-member-select" class="mb-1.5 block text-xs font-medium text-zinc-300">
          Name
        </label>
        <div class="relative">
          <select
            id="kiosk-member-select"
            v-model="selectedMember"
            class="w-full appearance-none rounded-lg border border-zinc-800 bg-[#141716] px-3.5 py-2.5 pr-9 text-sm text-zinc-100 outline-none transition-colors focus:border-teal-500/70 cursor-pointer"
          >
            <option v-for="member in members" :key="member" :value="member" class="bg-zinc-900">
              {{ member }}
            </option>
          </select>
          <UIcon
            name="i-lucide-chevron-down"
            class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-zinc-400"
          />
        </div>
      </div>

      <!-- Clock In / Clock Out -->
      <div class="grid grid-cols-2 gap-2.5" role="group" aria-label="Clock action">
        <button
          type="button"
          class="rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
          :class="
            action === 'in'
              ? 'bg-white text-zinc-950 font-semibold'
              : 'border border-zinc-800 bg-[#181b1a] text-zinc-300 hover:text-white'
          "
          @click="action = 'in'"
        >
          Clock In
        </button>
        <button
          type="button"
          class="rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
          :class="
            action === 'out'
              ? 'bg-white text-zinc-950 font-semibold'
              : 'border border-zinc-800 bg-[#181b1a] text-zinc-300 hover:text-white'
          "
          @click="action = 'out'"
        >
          Clock Out
        </button>
      </div>

      <!-- Submit -->
      <UButton
        block
        size="md"
        color="primary"
        variant="solid"
        :label="
          submitted
            ? `${action === 'in' ? 'Clocked In' : 'Clocked Out'} · ${selectedMember}`
            : 'Submit'
        "
        class="font-semibold"
        @click="submitPreview"
      />
    </div>
  </div>
</template>
