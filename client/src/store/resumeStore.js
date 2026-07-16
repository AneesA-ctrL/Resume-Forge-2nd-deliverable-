import { reactive } from 'vue';

// --- Reactivity System ---
// A plain object wrapped in reactive() becomes deeply reactive.
// Any component that imports `resume` will automatically re-render
// whenever a property on it changes, anywhere in the app.
export const resume = reactive({
  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
  },
  experience: [],
  skills: [],
});

// Replace the whole resume (used when loading saved data from the backend)
export function setResume(data) {
  Object.assign(resume.personal, data.personal || {});
  resume.experience = data.experience || [];
  resume.skills = data.skills || [];
}
