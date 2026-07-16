<template>
  <div class="section">
    <h3>Experience</h3>

    <!-- v-for: render one row per experience item, :key required for list diffing -->
    <div v-for="(item, i) in local" :key="i" class="exp-row">
      <!-- v-model: two-way binding, shorthand for :value + @input -->
      <input v-model="item.company" placeholder="Company" />
      <input v-model="item.role" placeholder="Role" />
      <input v-model="item.start" placeholder="Start (e.g. 2022)" />
      <input v-model="item.end" placeholder="End (e.g. Present)" />
      <textarea v-model="item.desc" placeholder="What did you do?"></textarea>
      <button class="remove" @click="removeItem(i)">✕ Remove</button>
    </div>

    <button class="add" @click="addItem">+ Add Experience</button>
  </div>
</template>

<script setup>
// props / emit: parent (Build.vue) passes `items` down as a prop;
// this component emits an 'update' event back up whenever it changes.
import { reactive, watch } from 'vue';

const props = defineProps({ items: { type: Array, default: () => [] } });
const emit = defineEmits(['update']);

// local reactive copy so v-model can edit freely without directly mutating a prop
const local = reactive(JSON.parse(JSON.stringify(props.items)));

// watch(): runs a callback whenever `local` changes (deep watch on the array/objects)
watch(
  local,
  (val) => emit('update', JSON.parse(JSON.stringify(val))),
  { deep: true }
);

function addItem() {
  local.push({ company: '', role: '', start: '', end: '', desc: '' });
}
function removeItem(i) {
  local.splice(i, 1);
}
</script>

<style scoped>
.section { margin-bottom: 24px; }
.exp-row { display: flex; flex-direction: column; gap: 6px; border: 1px solid #ddd; padding: 12px; border-radius: 8px; margin-bottom: 10px; }
input, textarea { padding: 8px; border: 1px solid #ccc; border-radius: 6px; font: inherit; }
.remove { align-self: flex-end; background: none; border: none; color: #b5432e; cursor: pointer; }
.add { padding: 8px 14px; border: 1px dashed #999; background: none; border-radius: 6px; cursor: pointer; }
</style>
