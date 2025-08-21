<script setup lang="ts">
const { data: tasks, error, status } = await useFetch('/api/tasks', {
  lazy: true,
});
</script>

<template>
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
  <div v-else>
    <article
        v-for="task in tasks"
        :key="task.id"
    >
      {{ task.title }}
      <div class="button-container">
        <NuxtLink
            role="button"
            :to="{ name: 'tasks-id', params: { id: task.id } }"
        >
          Go to Task
        </NuxtLink>
      </div>
    </article>
  </div>
</template>

<style>
.error {
  color: red;
}
</style>
