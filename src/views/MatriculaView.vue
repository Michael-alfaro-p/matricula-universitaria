<template>
  <Navbar />
  <div class="matricula-page">
    <h2>📚 Cursos disponibles</h2>

    <div v-if="loading" class="loading">Cargando cursos...</div>
    <div v-else class="courses-grid">
      <div
        v-for="curso in cursos"
        :key="curso.id"
        class="course-card"
        :class="{ selected: seleccionados.includes(curso.id) }"
        @click="toggleCurso(curso.id)"
      >
        <h3>{{ curso.nombre }}</h3>
        <p>{{ curso.codigo }} | {{ curso.creditos }} créditos</p>
      </div>
    </div>

    <button @click="matricularse">Matricularse</button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '../supabase/client'
import Navbar from '../components/Navbar.vue'

const route = useRoute()
const cursos = ref([])
const seleccionados = ref([])
const loading = ref(true)

onMounted(async () => {
  const { career_id, semester_id } = route.query
  const { data } = await supabase
    .from('courses')
    .select('*')
    .eq('career_id', career_id)
    .eq('semester_id', semester_id)

  cursos.value = data || []
  loading.value = false
})

const toggleCurso = (id) => {
  if (seleccionados.value.includes(id)) {
    seleccionados.value = seleccionados.value.filter(c => c !== id)
  } else {
    seleccionados.value.push(id)
  }
}

const matricularse = () => {
  if (seleccionados.value.length === 0) {
    alert('Selecciona al menos un curso.')
    return
  }
  alert(`Te has matriculado en los cursos: ${seleccionados.value.join(', ')}`)
}
</script>

<style scoped>
.matricula-page {
  margin-top: 100px;
  text-align: center;
  padding: 30px;
  font-family: 'Poppins', sans-serif;
}

h2 {
  color: #1e3a8a;
  margin-bottom: 30px;
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.course-card {
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  cursor: pointer;
  transition: all 0.3s ease;
}

.course-card:hover {
  border-color: #2563eb;
  transform: translateY(-3px);
}

.course-card.selected {
  border-color: #2563eb;
  background: #eff6ff;
}

button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 14px 20px;
  border-radius: 10px;
  font-weight: 600;
  transition: 0.3s;
}

button:hover {
  background: #1e40af;
}
</style> 