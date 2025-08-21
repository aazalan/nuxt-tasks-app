<script setup lang="ts"></script>

<template>
  <AppNavBar />

  <div class="container">
    <slot />
  </div>
</template>

<style>
.button-container {
  display: flex;
  justify-content: end;
}
</style>
