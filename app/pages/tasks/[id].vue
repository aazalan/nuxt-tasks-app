<script setup lang="ts">
const route = useRoute();
const { data: task, error, status } = await useFetch(`/api/tasks/${route.params.id}`, {
  lazy: true,
});
</script>

<template>
  <h1>Task Page</h1>
  <article
      v-if="status === 'pending'"
      aria-busy="true"
  />
  <article
      v-else-if="error"
      class="error"
  >
    {{ error.statusMessage }}
  </article>
  <article v-else>
    {{ task.title }}
  </article>
</template>

<style scoped></style>
