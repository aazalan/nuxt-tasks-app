<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '~~/stores/auth';
import { useRouter } from 'vue-router';

const auth = useAuthStore();
const email = ref('');
const password = ref('');
const errorMessage = ref('');
const router = useRouter();

async function register() {
  try {
    await auth.signUp(email.value, password.value);
    router.push('/tasks');
  } catch (e) {
    errorMessage.value = e.message ?? 'Auth error';
  }
}

definePageMeta({
  layout: 'login',
});
</script>

<template>
  <form @submit.prevent="register">
    <input v-model="email" placeholder="Email" type="email"/>
    <input v-model="password" placeholder="Password" type="password"/>
    <button type="submit">Register</button>
    <article
        v-if="errorMessage"
        class="error"
    >
      {{ errorMessage }}
    </article>
  </form>
</template>

