<template>
  <div class="home">
    <h1>Resume Forge</h1>
    <p>A simple resume builder. Fill your details, preview, and save to the server.</p>
    <router-link to="/build" class="cta">Start Building →</router-link>
  </div>
</template>

<script setup></script>

<style scoped>
.home { max-width: 600px; margin: 60px auto; text-align: center; }
.cta { display: inline-block; margin-top: 20px; padding: 10px 20px; background: #b5432e; color: #fff; border-radius: 6px; text-decoration: none; }
</style>
