<template>
  <Navbar />
  <div class="page">
    <div class="card">
      <h2>Selecciona tu carrera y semestre</h2>
      <div class="selectors">
        <select v-model="selectedCareer">
          <option disabled value="">Selecciona una carrera</option>
          <option v-for="c in careers" :key="c.id" :value="c.id">{{ c.nombre }}</option>
        </select>

        <select v-model="selectedSemester">
          <option disabled value="">Selecciona un semestre</option>
          <option v-for="s in semesters" :key="s.id" :value="s.id">{{ s.nombre }}</option>
        </select>
      </div>
      <button @click="goToMatricula">Continuar</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase/client'
import Navbar from '../components/Navbar.vue'

const router = useRouter()
const careers = ref([])
const semesters = ref([])
const selectedCareer = ref('')
const selectedSemester = ref('')

onMounted(async () => {
  const { data: c } = await supabase.from('careers').select('*')
  careers.value = c || []
  const { data: s } = await supabase.from('semesters').select('*')
  semesters.value = s || []
})

const goToMatricula = () => {
  if (!selectedCareer.value || !selectedSemester.value) {
    alert('Selecciona una carrera y un semestre.')
    return
  }
  router.push(`/matricula?career_id=${selectedCareer.value}&semester_id=${selectedSemester.value}`)
}
</script>

<style scoped>
.page {
  background: #f0f4f8;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card {
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  text-align: center;
  max-width: 400px;
  width: 100%;
}

h2 {
  color: #1e3a8a;
  margin-bottom: 20px;
}

select {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ccc;
  margin: 10px 0;
}

button {
  width: 100%;
  background: #2563eb;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #1e40af;
}
</style>