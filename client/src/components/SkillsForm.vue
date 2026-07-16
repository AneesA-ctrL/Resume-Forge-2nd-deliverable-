<template>
  <div class="section">
    <h3>Skills</h3>

    <!-- v-model + v-on: type a skill, press Enter to add it -->
    <input
      v-model="newSkill"
      @keyup.enter="addSkill"
      placeholder="Type a skill and press Enter"
    />

    <!-- v-if / v-else: show a hint when the list is empty -->
    <p v-if="local.length === 0" class="hint">No skills added yet.</p>
    <ul v-else class="skill-list">
      <!-- v-for with :key -->
      <li v-for="(skill, i) in local" :key="skill + i">
        {{ skill }}
        <button @click="removeSkill(i)">✕</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { reactive, ref, watch } from 'vue';

const props = defineProps({ items: { type: Array, default: () => [] } });
const emit = defineEmits(['update']);

const local = reactive([...props.items]);
const newSkill = ref('');

watch(local, (val) => emit('update', [...val]), { deep: true });

function addSkill() {
  const value = newSkill.value.trim();
  if (value) local.push(value);
  newSkill.value = '';
}
function removeSkill(i) {
  local.splice(i, 1);
}
</script>

<style scoped>
input { padding: 8px; border: 1px solid #ccc; border-radius: 6px; width: 100%; font: inherit; margin-bottom: 10px; }
.hint { color: #888; font-size: 0.9em; }
.skill-list { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.skill-list li { background: #eee; padding: 4px 10px; border-radius: 14px; }
.skill-list button { border: none; background: none; cursor: pointer; margin-left: 4px; }
</style>
