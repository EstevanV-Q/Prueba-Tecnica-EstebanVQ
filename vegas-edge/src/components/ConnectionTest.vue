<template>
  <div class="p-4 bg-background-secondary rounded-lg border border-accent/20">
    <h3 class="text-lg font-semibold text-text-primary mb-4">Test de Conexión</h3>
    
    <div class="space-y-4">
      <div>
        <label class="block text-text-primary text-sm font-medium mb-2">
          URL del Backend:
        </label>
        <input
          v-model="apiUrl"
          type="text"
          class="casino-input w-full"
           placeholder="http://localhost:5122/api"
        />
      </div>
      
      <div class="flex space-x-4">
        <button
          @click="testConnection"
          :disabled="isTesting"
          class="casino-button py-2 px-4 disabled:opacity-50"
        >
          {{ isTesting ? 'Probando...' : 'Probar Conexión' }}
        </button>
        
        <button
          @click="toggleOfflineMode"
          :class="[
            'py-2 px-4 rounded-lg font-semibold',
            offlineMode ? 'bg-accent text-background' : 'bg-primary text-text-primary'
          ]"
        >
          {{ offlineMode ? 'Modo Offline (Activo)' : 'Modo Online' }}
        </button>
      </div>
      
      <div v-if="testResult" class="mt-4 p-3 rounded-lg" :class="testResult.success ? 'bg-green-900/20 border border-green-500' : 'bg-red-900/20 border border-red-500'">
        <p class="text-sm" :class="testResult.success ? 'text-green-400' : 'text-red-400'">
          {{ testResult.message }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import { getApiBaseUrl } from '../config/api'

const apiUrl = ref(getApiBaseUrl())
const isTesting = ref(false)
const offlineMode = ref(false)
const testResult = ref<{ success: boolean; message: string } | null>(null)

async function testConnection() {
  isTesting.value = true
  testResult.value = null
  
  try {
    const response = await axios.get(`${apiUrl.value}/user/exists/test`, {
      timeout: 5000,
      httpsAgent: {
        rejectUnauthorized: false
      }
    })
    
    testResult.value = {
      success: true,
      message: `✅ Conexión exitosa! Status: ${response.status}`
    }
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
    testResult.value = {
      success: false,
      message: `❌ Error: ${errorMessage}`
    }
  } finally {
    isTesting.value = false
  }
}

function toggleOfflineMode() {
  offlineMode.value = !offlineMode.value
  // Aquí podrías cambiar la configuración global
  console.log('Modo offline:', offlineMode.value)
}
</script>
