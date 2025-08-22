<script setup lang="ts">
import type {Task} from "~~/types/entities";

const { data: tasks, error, status } = await useFetch('/api/tasks', {
  lazy: true,
});

useHead({
  title: 'Tasks',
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
        v-for="task in (tasks as Task[])"
        :key="task.id"
    >
      <h4>
        {{ task.title }}
      </h4>
      <div>
        {{ task.description }}
      </div>
      <div class="button-container">
        <NuxtLink
            role="button"
            :to="{ name: 'tasks-id', params: { id: task.id } }"
        >
          View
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
