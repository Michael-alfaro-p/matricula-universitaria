<template>
  <div class="teacher-page">
    <h2>👨‍🏫 Bienvenido, {{ docente?.nombre }}</h2>

    <h3>Cursos asignados</h3>

    <div v-if="loading">Cargando cursos...</div>

    <div v-else class="courses-grid">
      <div v-for="curso in cursos" :key="curso.id" class="course-card">
        <h4>{{ curso.nombre }}</h4>
        <p>{{ curso.codigo }} | {{ curso.creditos }} créditos</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { supabase } from "../supabase/client";

const docente = ref(null);
const cursos = ref([]);
const loading = ref(true);

onMounted(async () => {

  // 1. Obtener el usuario autenticado
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (!authData?.user) {
    alert("No hay usuario autenticado");
    return;
  }

  const auth_id = authData.user.id;

  // 2. Buscar al docente en base a su auth_id
  const { data: docenteData, error: docenteError } = await supabase
    .from("teachers")
    .select("*")
    .eq("auth_id", auth_id)
    .single();

  if (!docenteData) {
    alert("Este usuario no está registrado como docente");
    return;
  }

  docente.value = docenteData;

  // 3. Obtener cursos asignados al docente usando teacher_id
  const { data: cursosData, error: cursosError } = await supabase
    .from("courses")
    .select("*")
    .eq("teacher_id", docenteData.id);

  cursos.value = cursosData || [];

  loading.value = false;
});
</script>

<style scoped>
.teacher-page {
  padding: 30px;
  font-family: 'Poppins', sans-serif;
}

.courses-grid {
  margin-top: 20px;
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

.course-card {
  background: white;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);
}
</style>
