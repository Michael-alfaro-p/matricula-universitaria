<template>
  <nav class="navbar">
    <div class="navbar-left">
      <h1>🎓 Sistema de Matrícula</h1>
    </div>
    <div class="navbar-right">
      <span class="user-info">👤 {{ userEmail }}</span>
      <button class="logout" @click="logout">Cerrar sesión</button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase/client'

const router = useRouter()
const userEmail = ref('')

onMounted(async () => {
  const { data } = await supabase.auth.getUser()
  userEmail.value = data?.user?.email || 'Usuario'
})

const logout = async () => {
  await supabase.auth.signOut()
  router.push('/login')
}
</script>

<style scoped>
.navbar {
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  padding: 14px 40px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 10;
}

.navbar h1 {
  color: #1e3a8a;
  font-size: 22px;
  font-weight: 700;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-info {
  color: #1f2937;
  font-weight: 500;
}

.logout {
  padding: 8px 16px;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  border: none;
  cursor: pointer;
  transition: 0.2s;
}

.logout:hover {
  background: #1e3a8a;
  transform: scale(1.05);
}
</style> 