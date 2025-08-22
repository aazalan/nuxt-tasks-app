<script setup lang="ts">
const errorMessage = ref('');
const loading = ref(false);
const taskName = ref('');
const taskDescription = ref('');

async function onSubmit() {
  try {
    if (!taskName.value.trim()) {
      errorMessage.value = 'Task is required';
      return;
    }

    loading.value = true;
    errorMessage.value = '';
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
  } catch (e) {

  }
  loading.value = false;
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
