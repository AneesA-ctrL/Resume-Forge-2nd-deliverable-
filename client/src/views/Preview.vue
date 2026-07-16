<template>
  <div class="preview">
    <!-- v-if: only render once there is at least a name to show -->
    <div v-if="resume.personal.name" class="resume-card">
      <h1>{{ resume.personal.name }}</h1>
      <h2>{{ resume.personal.title }}</h2>
      <p class="contact">
        {{ resume.personal.email }} · {{ resume.personal.phone }} · {{ resume.personal.location }}
      </p>

      <!-- v-html: render the summary as raw HTML (allows simple <b>/<i> formatting) -->
      <p class="summary" v-html="resume.personal.summary"></p>

      <!-- v-show: section stays in the DOM, just hidden if there's nothing to show -->
      <section v-show="resume.experience.length">
        <h3>Experience</h3>
        <!-- v-for: list rendering -->
        <div v-for="(job, i) in resume.experience" :key="i" class="job">
          <strong>{{ job.role }}</strong> — {{ job.company }}
          <span class="dates">{{ job.start }} – {{ job.end }}</span>
          <p>{{ job.desc }}</p>
        </div>
      </section>

      <section v-show="resume.skills.length">
        <h3>Skills</h3>
        <span v-for="(skill, i) in resume.skills" :key="i" class="skill-pill">{{ skill }}</span>
      </section>
    </div>

    <!-- v-else: friendly empty state -->
    <p v-else>Nothing to preview yet. <router-link to="/build">Go build your resume</router-link>.</p>
  </div>
</template>

<script setup>
import { resume } from '../store/resumeStore.js';
</script>

<style scoped>
.preview { max-width: 700px; margin: 0 auto; padding: 24px; }
.resume-card { border: 1px solid #ddd; border-radius: 10px; padding: 24px; }
.contact { color: #666; }
.job { margin-bottom: 12px; }
.dates { color: #888; font-size: 0.9em; margin-left: 6px; }
.skill-pill { display: inline-block; background: #eee; padding: 4px 10px; border-radius: 14px; margin: 4px 6px 0 0; }
</style>
