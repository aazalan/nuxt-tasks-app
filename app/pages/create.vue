<script setup lang="ts">
import { useAsyncAction } from '@/composables/useAsyncAction';

const { loading, errorMessage, doAction } = useAsyncAction();

const taskName = ref('');
const taskDescription = ref('');

async function onSubmit() {
  await doAction(async () => {
    const task = await $fetch('/api/tasks', {
      method: 'POST',
      body: {
        title: taskName.value,
        description: taskDescription.value,
      },
    });

    navigateTo({
      name: 'tasks-id',
      params: {
        id: task.id,
      },
    });
  });
}

useHead({
  title: 'Task Create',
});
</script>

<template>
  <div>
    <article
        v-if="errorMessage"
        class="error"
    >
      {{ errorMessage }}
    </article>
    <article v-else-if="loading" aria-busy="true" />
    <form
        v-else
        @submit.prevent="onSubmit"
    >
      <label>
        Task
        <input
            name="title"
            v-model="taskName"
        />
      </label>
      <label>
        Task Description
        <input
            name="description"
            v-model="taskDescription"
        />
      </label>
      <div class="button-container">
        <button>Create</button>
      </div>
    </form>
  </div>
</template>

<style scoped></style>
