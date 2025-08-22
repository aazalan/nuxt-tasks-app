<script setup lang="ts">
const route = useRoute();
const { data: task, error, status } = await useFetch(`/api/tasks/${route.params.id}`, {
  lazy: true,
});

const title = computed(() => task.value?.title || '');

useHead({
  title,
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
    <h4>
      {{ task.title }}
    </h4>
    <div>
      {{ task.description }}
    </div>
  </article>
</template>

<style scoped></style>
