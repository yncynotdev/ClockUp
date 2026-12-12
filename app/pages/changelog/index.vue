<script setup lang="ts">
import type { ChangelogVersionProps } from "@nuxt/ui";

const appConfig = useAppConfig();

const versions = ref<ChangelogVersionProps[]>([
  {
    date: "2026-12-07",
    title: "Flexible Attendance Cutoffs",
    description:
      "Introduced a cutoff range selector for more flexible attendance reporting, alongside minor interface refinements.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/1.x.x/flexible-attendance-cutoffs",
    badge: "v1.1.0",
  },
  {
    date: "2026-11-19",
    title: "Resource Optimization & Maintenance",
    description:
      "Reduced unnecessary server requests, refined year-level attendance filtering, and updated system configurations for more efficient operation.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/1.x.x/resource-optimization-and-maintenance",
    badge: "v1.0.1c",
  },
  {
    date: "2026-11-12",
    title: "Introducing ClockUp 1.0",
    description:
      "ClockUp reaches its first stable release, bringing refined attendance workflows, stronger security, improved reliability, and a more polished experience.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/1.x.x/introducing-clockup-v1",
    badge: "v1.0.0",
  },
  {
    date: "2026-10-28",
    title: "Client-Side Security Patches",
    description:
      "Patched client-side credential handling, corrected vision-library integrity checks, and refined email verification and repository maintenance",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/1.0.0-rc.x/client-side-security-patches",
    badge: "v1.0.0-rc.3",
  },
  {
    date: "2026-10-27",
    title: "Tooling Modernization",
    description:
      "Migrated to Vite+ and fixed the client CI workflow to keep release-candidate builds running smoothly.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/1.0.0-rc.x/tooling-modernization",
    badge: "v1.0.0-rc.2",
  },
  {
    date: "2026-10-24",
    title: "Security & Stability",
    description:
      "Strengthened API security, fixed attendance and export issues, and expanded end-to-end testing ahead of ClockUp 1.0.0.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/1.0.0-rc.x/security-and-stability",
    badge: "v1.0.0-rc.1",
  },
  {
    date: "2026-10-18",
    title: "Release Candidate 1",
    description:
      "ClockUp reaches its first release candidate, with attendance status fixes and a refined production deployment workflow.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/1.0.0-rc.x/release-candidate",
    badge: "v1.0.0-rc.0",
  },
  {
    date: "2026-10-16",
    title: "Introducing ClockUp",
    description:
      "A refreshed ClockUp identity, Filipino language support, faster admin navigation, and clearer camera consent notices.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/0.9.x/introducing-clockup",
    badge: "v0.9.11",
  },
  {
    date: "2026-10-13",
    title: "Holiday & Staff Management",
    description:
      "Introduced a holidays API and clock presets for staff creation, alongside improved OTP emails and client-side refinements.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/0.9.x/holiday-and-staff-management",
    badge: "v0.9.10",
  },
  {
    date: "2026-10-09",
    title: "Attendance & Realtime Improvements",
    description:
      "Improved attendance tracking with clock-out images, working-hours summaries, timezone settings, and real-time updates.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/0.9.x/attendance-and-realtime-improvements",
    badge: "v0.9.9",
  },
  {
    date: "2026-09-30",
    title: "Maintenance & Refinements",
    description:
      "Minor fixes, UI refinements, security improvements, and development workflow updates across ClockUp.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/0.9.x/maintenance-and-refinements",
    badge: "v0.9.8",
  },
  {
    date: "2026-09-24",
    title: "Attendance Data Export",
    description:
      "Download attendance records as PDF or Excel files for easier reporting and record keeping.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/0.9.x/attendance-data-export",
    badge: "v0.9.7",
  },
  {
    date: "2026-09-14",
    title: "Attendance Calendar",
    description:
      "Introducing a calendar-based system for easily filtering and navigating attendance records.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/0.9.x/attendance-calendar",
    badge: "v0.9.6",
  },
  {
    date: "2026-09-10",
    title: "Improve Infrastructure and Revamped Icon",
    description:
      "Improved ClockUp’s infrastructure with CI/CD, unit and E2E testing, and a more reliable development workflow, alongside minor fixes and refinements.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/0.9.x/improve-infrastructure",
    badge: "v0.9.5",
  },
  {
    date: "2026-09-01",
    title: "Legacy Integration Complete",
    description:
      "Completed the transition from ClockUp's legacy implementation to its new infrastructure and system architecture.",
    image: "/thumbnail/thumbnail.png",
    to: "/changelog/0.9.x/legacy-integration-complete",
    badge: "v0.9.4",
  },
]);
</script>

<template>
  <AppDotMatrix class="min-h-full">
    <section v-reveal class="border-b border-default py-14 sm:py-20">
      <UContainer class="max-w-7xl">
        <div class="max-w-2xl">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
          >
            <span class="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span>Latest release · v{{ appConfig.version }}</span>
          </div>

          <h1
            class="mt-6 font-display text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-highlighted uppercase sm:text-5xl"
          >
            Changelog
          </h1>

          <p class="mt-4 text-base leading-relaxed text-toned sm:text-lg">
            Follow the latest updates and improvements of ClockUp across attendance workflows,
            security, and infrastructure.
          </p>
        </div>
      </UContainer>
    </section>

    <section class="py-12 sm:py-16">
      <UContainer class="max-w-7xl">
        <UChangelogVersions :versions="versions" />
      </UContainer>
    </section>
  </AppDotMatrix>
</template>
