<script setup lang="ts">
import { parsePolicyMarkdown } from "~/utils/policy";

const props = defineProps<{
  content: string;
  description: string;
}>();

const policy = computed(() => parsePolicyMarkdown(props.content));
const activeId = ref("");

let observer: IntersectionObserver | undefined;

onMounted(() => {
  const firstId = policy.value.sections[0]?.id;
  if (firstId) activeId.value = firstId;

  const els = policy.value.sections
    .map((section) => document.getElementById(section.id))
    .filter((el): el is HTMLElement => el !== null);

  if (!els.length) return;

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visible[0]?.target.id) {
        activeId.value = visible[0].target.id;
      }
    },
    { rootMargin: "-96px 0px -65% 0px", threshold: 0 },
  );

  for (const el of els) observer.observe(el);
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <div class="min-h-full">
    <!-- Hero with dot-matrix background -->
    <AppDotMatrix as="section" v-reveal class="border-b border-default py-14 sm:py-20">
      <UContainer class="max-w-7xl">
        <div class="max-w-2xl">
          <div
            v-if="policy.effectiveDate"
            class="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
          >
            <span class="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span>Effective Date: {{ policy.effectiveDate }}</span>
          </div>

          <h1
            class="mt-6 font-display text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-highlighted uppercase sm:text-5xl"
          >
            {{ policy.title }}
          </h1>

          <p class="mt-4 text-base leading-relaxed text-toned sm:text-lg">
            {{ description }}
          </p>
        </div>
      </UContainer>
    </AppDotMatrix>

    <!-- Contents sidebar + numbered sections -->
    <section class="bg-default py-12 sm:py-16">
      <UContainer class="max-w-7xl">
        <div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-[260px_1fr] lg:gap-14">
          <aside
            class="rounded-2xl border border-default bg-elevated p-5 shadow-xs lg:sticky lg:top-24"
          >
            <p class="font-mono text-[11px] font-semibold tracking-widest text-muted uppercase">
              CONTENTS
            </p>

            <nav aria-label="Table of contents" class="mt-3.5 space-y-1">
              <a
                v-for="section in policy.sections"
                :key="section.id"
                :href="`#${section.id}`"
                class="block rounded-md px-2 py-1 text-xs leading-relaxed transition-colors"
                :class="
                  activeId === section.id
                    ? 'bg-primary/10 font-medium text-primary'
                    : 'text-toned hover:bg-muted hover:text-highlighted'
                "
              >
                <span class="font-mono text-[11px] opacity-80">{{ section.number }}</span>
                <span class="mx-1 opacity-60">·</span>
                <span>{{ section.title }}</span>
              </a>
            </nav>
          </aside>

          <article class="max-w-3xl">
            <div
              v-if="policy.intro"
              class="policy-prose text-sm leading-relaxed text-toned sm:text-[15px]"
            >
              <Markdown>{{ policy.intro }}</Markdown>
            </div>

            <div class="mt-8 space-y-8">
              <section
                v-for="section in policy.sections"
                :id="section.id"
                :key="section.id"
                class="scroll-mt-24 border-t border-default pt-8"
              >
                <span class="font-mono text-xs font-medium text-primary">
                  {{ section.number }}
                </span>

                <h2 class="mt-1.5 text-xl font-bold tracking-tight text-highlighted">
                  {{ section.title }}
                </h2>

                <div class="policy-prose mt-3 text-sm leading-relaxed text-toned sm:text-[15px]">
                  <Markdown>{{ section.body }}</Markdown>
                </div>
              </section>
            </div>
          </article>
        </div>
      </UContainer>
    </section>
  </div>
</template>

<style scoped>
.policy-prose :deep(h3) {
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--ui-text-highlighted);
}

.policy-prose :deep(p + p) {
  margin-top: 0.75rem;
}

.policy-prose :deep(ul) {
  margin-top: 0.75rem;
  list-style-type: disc;
  padding-left: 1.25rem;
}

.policy-prose :deep(li + li) {
  margin-top: 0.35rem;
}

.policy-prose :deep(strong) {
  font-weight: 600;
  color: var(--ui-text-highlighted);
}

.policy-prose :deep(a) {
  color: var(--ui-primary);
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
