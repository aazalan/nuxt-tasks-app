<script setup lang="ts">
const errorMessage = ref('');
const loading = ref(false);
const taskName = ref('');

async function onSubmit() {
  try {
    if (!taskName.value.trim()) {
      errorMessage.value = 'Task is required';
      return;
    }

    loading.value = true;
    errorMessage.value = '';
    const result = await $fetch('/api/tasks', {
      method: 'POST',
      body: {
        title: taskName.value,
      },
    });

    navigateTo({
      name: 'tasks-id',
      params: {

      },
    });
  } catch (e) {

  }
  loading.value = false;
}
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
    <form @submit.prevent="onSubmit">
      <label>
        Task
        <input
            name="title"
            v-model="taskName"
        />
      </label>
      <div class="button-container">
        <button>Create</button>
      </div>
    </form>
  </div>
</template>

<style scoped></style>
