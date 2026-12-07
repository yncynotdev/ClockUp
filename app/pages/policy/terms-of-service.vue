<script setup lang="ts">
import content from "./terms-of-service.md?raw";

const description =
  "These Terms govern access to and use of the ClockUp website, applications, demonstrations, and related services operated by Isaac Yancy Paala (yncynotdev).";
</script>

<template>
  <PolicyDocument :content="content" :description="description" />
</template>
