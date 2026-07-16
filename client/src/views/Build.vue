<template>
  <div class="build">
    <h1>Build Your Resume</h1>

    <!-- v-if / v-else: loading state while we fetch saved data from Express -->
    <p v-if="loading">Loading saved resume...</p>

    <div v-else>
      <div class="section">
        <h3>Personal Info</h3>
        <!-- v-model directly on the shared reactive store -->
        <input v-model="resume.personal.name" placeholder="Full Name" />
        <input v-model="resume.personal.title" placeholder="Job Title" />
        <input v-model="resume.personal.email" placeholder="Email" />
        <input v-model="resume.personal.phone" placeholder="Phone" />
        <input v-model="resume.personal.location" placeholder="Location" />
        <textarea v-model="resume.personal.summary" placeholder="Short summary about you"></textarea>

        <!-- computed: derived value that updates automatically -->
        <p class="hint">Contact preview: {{ contactLine }}</p>
      </div>

      <!-- props down: pass store arrays as props -->
      <!-- emit up: child sends 'update' event with the new array -->
      <ExperienceForm :items="resume.experience" @update="resume.experience = $event" />
      <SkillsForm :items="resume.skills" @update="resume.skills = $event" />

      <button class="save" @click="save">💾 Save Resume</button>
      <!-- v-show: keep in DOM, just toggle visibility (good for quick fade messages) -->
      <span v-show="savedMessage" class="saved-msg">{{ savedMessage }}</span>

      <router-link to="/preview" class="preview-link">Go to Preview →</router-link>
    </div>
  </div>
</template>

<script setup>
// Lifecycle Hooks: onMounted runs once after the component is inserted into the DOM
import { onMounted, computed, ref, watch } from 'vue';
import ExperienceForm from '../components/ExperienceForm.vue';
import SkillsForm from '../components/SkillsForm.vue';
import { resume, setResume } from '../store/resumeStore.js';

const loading = ref(true);
const savedMessage = ref('');

// computed(): recalculates whenever resume.personal changes
const contactLine = computed(
  () => `${resume.personal.email || '—'} | ${resume.personal.phone || '—'}`
);

// watch(): react to any change in the resume, e.g. to clear the "saved" message
watch(resume, () => { savedMessage.value = ''; }, { deep: true });

onMounted(async () => {
  try {
    const res = await fetch('/api/resume');
    if (res.ok) setResume(await res.json());
  } catch (err) {
    console.error('Could not load saved resume:', err);
  } finally {
    loading.value = false;
  }
});

// Express.js call: POST the current resume to the backend to persist it
async function save() {
  const res = await fetch('/api/resume', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(resume),
  });
  savedMessage.value = res.ok ? '✔ Saved!' : '✕ Save failed';
}
</script>

<style scoped>
.build { max-width: 700px; margin: 0 auto; padding: 24px; }
.section { margin-bottom: 24px; display: flex; flex-direction: column; gap: 8px; }
input, textarea { padding: 8px; border: 1px solid #ccc; border-radius: 6px; font: inherit; }
.hint { color: #888; font-size: 0.9em; margin: 0; }
.save { padding: 10px 18px; background: #b5432e; color: #fff; border: none; border-radius: 6px; cursor: pointer; }
.saved-msg { margin-left: 10px; color: green; }
.preview-link { display: inline-block; margin-left: 16px; }
</style>
