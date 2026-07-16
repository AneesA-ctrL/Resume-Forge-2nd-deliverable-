<template>
  <!-- v-bind: dynamically bind class based on reactive state -->
  <div :class="['app-shell', darkMode ? 'dark' : '']">
    <nav>
      <b>Resume Forge</b>
      <!-- router-link: navigation without full page reload -->
      <router-link to="/">Home</router-link>
      <router-link to="/build">Build</router-link>
      <router-link to="/preview">Preview</router-link>

      <!-- emit example: ThemeToggle emits 'toggle', App listens with v-on (@) -->
      <ThemeToggle @toggle="darkMode = !darkMode" />
    </nav>

    <!-- router-view: renders the component matched by the current route -->
    <router-view />
  </div>
</template>

<script setup>
// ref(): basic reactive primitive value
import { ref } from 'vue';
import ThemeToggle from './components/ThemeToggle.vue';

const darkMode = ref(false);
</script>

<style scoped>
.app-shell { min-height: 100vh; }
nav { display: flex; gap: 16px; align-items: center; padding: 14px 24px; border-bottom: 1px solid #ddd; }
nav a { text-decoration: none; color: #333; font-weight: 500; }
nav a.router-link-active { color: #b5432e; }
.app-shell.dark { background: #1b1b1f; color: #eee; }
.app-shell.dark nav { border-color: #333; }
.app-shell.dark nav a { color: #eee; }
</style>
