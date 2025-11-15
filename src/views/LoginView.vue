<template>
  <div class="login-bg">
    <div class="login-box">
      <h2>Bienvenido 👋</h2>
      <p>Accede al sistema de matrícula virtual</p>
      <input v-model="email" type="email" placeholder="Correo electrónico" />
      <input v-model="password" type="password" placeholder="Contraseña" />
      <button @click="login">Iniciar sesión</button>
      <p class="register-text">¿No tienes cuenta? 
        <a @click="register">Regístrate aquí</a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from '../supabase/client'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value
  })

  if (error) {
    alert('Credenciales incorrectas')
    return
  }

  const user = authData.user

  // Buscar si es docente
  const { data: teacher } = await supabase
    .from('teachers')
    .select('*')
    .eq('auth_id', user.id)
    .single()

  if (teacher) {
    router.push('/docente')
    return
  }

  // Si no es docente, es alumno → revisamos students
  const { data: student } = await supabase
    .from('students')
    .select('*')
    .eq('auth_id', user.id)
    .single()

  if (student) {
    router.push('/carreras')
    return
  }

  alert('No tienes un rol asignado en el sistema.')
}
</script>


<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');

.login-bg {
  height: 100vh;
  background: linear-gradient(135deg, #1e3a8a, #2563eb);
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Poppins', sans-serif;
}

.login-box {
  background: white;
  border-radius: 20px;
  padding: 40px;
  width: 350px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.2);
  text-align: center;
  animation: fadeIn 0.8s ease-in-out;
}

h2 {
  color: #1e3a8a;
  margin-bottom: 10px;
  font-weight: 600;
}

p {
  color: #4b5563;
  margin-bottom: 20px;
}

input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  outline: none;
  transition: border 0.3s;
}

input:focus {
  border: 1px solid #2563eb;
}

button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 10px;
  width: 100%;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

button:hover {
  background: #1d4ed8;
}

.register-text {
  margin-top: 15px;
}

a {
  color: #2563eb;
  cursor: pointer;
  text-decoration: none;
  font-weight: 500;
}

a:hover {
  text-decoration: underline;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
</style>  