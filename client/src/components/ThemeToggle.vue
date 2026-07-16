<template>
  <!-- v-on / event handling: emit a custom event up to the parent (App.vue) -->
  <button class="toggle-btn" @click="$emit('toggle')">🌓 Theme</button>
</template>

<script setup>
// defineEmits: declares which custom events this component can send to its parent
defineEmits(['toggle']);
</script>

<style scoped>
.toggle-btn { margin-left: auto; border: 1px solid #ccc; background: none; border-radius: 6px; padding: 6px 10px; cursor: pointer; }
</style>
