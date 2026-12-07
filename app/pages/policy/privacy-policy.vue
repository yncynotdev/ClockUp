<script setup lang="ts">
import content from "./privacy-policy.md?raw";

const description =
  "How ClockUp handles attendance records, camera verification images, and personal information with zero permanent biometric storage.";
</script>

<template>
  <PolicyDocument :content="content" :description="description" />
</template>
