<script setup>
import content from "./flexible-attendance-cutoffs.md?raw";

definePageMeta({
  layout: "policy",
});
</script>

<template>
  <DocsCard :content="content" />
</template>
