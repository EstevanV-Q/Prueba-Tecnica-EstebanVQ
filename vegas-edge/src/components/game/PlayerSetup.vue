<template>
  <div class="vip-layout">
    <!-- Header VIP similar al del juego -->
    <header class="vip-header-new">
      <!-- Contenido Central (Branding) -->
      <div class="vip-branding">
        <div class="vip-logo-container">
          <Dice1 class="vip-logo-icon" />
        </div>
        <h1 class="vip-title-new">
          {{ $t('app.title') }}
        </h1>
      </div>
      
      <!-- Contenido Derecho (Selector de Idioma) -->
      <div class="vip-header-actions">
        <div class="vip-language-dropdown">
          <button class="vip-button-outline-sm">
            <Globe class="vip-button-icon" />
          </button>
          <select
            v-model="currentLocale"
            @change="changeLanguage"
            class="vip-language-select"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>
      </div>
    </header>

    <!-- Contenedor Principal Centrado -->
    <div class="vip-setup-centered">
      <!-- Panel Principal con Tabs -->
      <div class="vip-setup-main-panel vip-card">
        <!-- Tabs VIP Minimalistas Elegantes -->
        <div class="relative mb-8">
          <div class="vip-tab-container">
            <button
              @click="activeTab = 'new'"
              :class="['vip-tab-button', { 'active': activeTab === 'new' }]"
            >
              <Dice1 class="h-3.5 w-3.5" />
              {{ $t('player.newGame') }}
            </button>
            
            <button
              @click="activeTab = 'load'"
              :class="['vip-tab-button', { 'active': activeTab === 'load' }]"
            >
              <FolderOpen class="h-3.5 w-3.5" />
              {{ $t('player.loadGame') }}
            </button>
          </div>
          
        </div>

        <!-- Contenido de Nuevo Juego -->
        <div v-if="activeTab === 'new'">
          <h2 class="vip-heading mb-6">
            <Dice1 class="inline mr-2 h-5 w-5" />
            {{ $t('player.newGame') }}
          </h2>
          
          <form @submit.prevent="handleNewGame" class="space-y-6">
            <!-- Campo: Nombre del Jugador -->
            <div class="space-y-3">
              <label class="vip-label">
                {{ $t('player.name') }}
              </label>
              <div class="vip-input-group">
                <User class="vip-input-icon h-5 w-5" />
                <input
                  v-model="newGameForm.name"
                  type="text"
                  :placeholder="$t('player.enterName')"
                  class="vip-input"
                  :class="{ 'vip-input-success': newGameForm.name.trim().length > 0 }"
                  required
                  maxlength="50"
                />
              </div>
            </div>
            
            <!-- Campo: Balance Inicial -->
            <div class="space-y-3">
              <label class="vip-label">
                {{ $t('player.balance') }}
              </label>
              <div class="vip-input-group">
                <DollarSign class="vip-input-icon h-5 w-5" />
                <input
                  v-model.number="newGameForm.balance"
                  type="number"
                  :placeholder="$t('player.enterBalance')"
                  class="vip-input"
                  :class="{
                    'vip-input-success': newGameForm.balance >= 100 && newGameForm.balance <= 10000,
                    'vip-input-error': newGameForm.balance > 0 && (newGameForm.balance < 100 || newGameForm.balance > 10000)
                  }"
                  min="100"
                  max="10000"
                  step="1"
                  required
                />
              </div>
              <p class="vip-text-muted text-sm">
                {{ $t('player.minBalance') }} - {{ $t('player.maxBalance') }}
              </p>
            </div>

            <!-- Botón de Envío Minimalista -->
            <div class="vip-form-button-container">
              <button
                type="submit"
                :disabled="!isNewGameValid || isLoading"
                class="vip-form-button"
              >
                <span v-if="isLoading">
                  <div class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Starting Game...
                </span>
                <span v-else>
                  <Dice1 class="h-4 w-4" />
                  {{ $t('player.startGame') }}
                </span>
              </button>
            </div>
          </form>
        </div>

        <!-- Contenido de Cargar Juego -->
        <div v-else-if="activeTab === 'load'">
          <h2 class="vip-heading mb-6">
            <FolderOpen class="inline mr-2 h-5 w-5" />
            {{ $t('player.loadGame') }}
          </h2>
          
          <form @submit.prevent="handleLoadGame" class="space-y-6">
            <!-- Campo: Nombre del Jugador -->
            <div class="space-y-3">
              <label class="vip-label">
                {{ $t('player.name') }}
              </label>
              <div class="vip-input-group">
                <User class="vip-input-icon h-5 w-5" />
                <input
                  v-model="loadGameForm.name"
                  type="text"
                  :placeholder="$t('player.enterName')"
                  class="vip-input"
                  :class="{ 'vip-input-success': loadGameForm.name.trim().length > 0 }"
                  required
                  maxlength="50"
                />
              </div>
            </div>

            <!-- Estado de guardado -->
            <div v-if="!hasSaveData" class="text-center py-8">
              <FolderOpen class="mx-auto h-12 w-12 text-text-muted mb-4" />
              <p class="vip-text-muted">No saved games found</p>
              <p class="vip-text-muted text-sm">Create a new game to get started</p>
            </div>

            <!-- Botón de Cargar Juego Minimalista -->
            <div v-else class="vip-form-button-container">
              <button
                type="submit"
                :disabled="!isLoadGameValid || isLoading"
                class="vip-form-button"
              >
                <span v-if="isLoading">
                  <div class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Loading Game...
                </span>
                <span v-else>
                  <FolderOpen class="h-4 w-4" />
                  {{ $t('player.loadGame') }}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/game'
// import ConnectionTest from '../ConnectionTest.vue' // Comentado - no se usa
import { User, DollarSign, Dice1, FolderOpen, Globe } from 'lucide-vue-next'
import axios from 'axios'
import { getApiBaseUrl } from '@/config/api'

const { locale } = useI18n()
const router = useRouter()
const gameStore = useGameStore()

// Estado del componente
const activeTab = ref<'new' | 'load'>('new')
const isLoading = ref(false)
const currentLocale = ref(locale.value)
const isBackendOnline = ref(false)
const checkingConnection = ref(false)

// Formularios
const newGameForm = ref({
  name: '',
  balance: 1000
})

const loadGameForm = ref({
  name: ''
})

// Computed
const hasSaveData = computed(() => gameStore.hasSaveData)

const isNewGameValid = computed(() => {
  return newGameForm.value.name.trim().length > 0 && 
         newGameForm.value.balance >= 100 && 
         newGameForm.value.balance <= 10000 &&
         isBackendOnline.value
})

const isLoadGameValid = computed(() => {
  return loadGameForm.value.name.trim().length > 0 && 
         isBackendOnline.value
})

// Métodos
async function checkBackendConnection() {
  checkingConnection.value = true
  try {
    const response = await axios.get(`${getApiBaseUrl()}/user/exists/test`, {
      timeout: 5000
    })
    isBackendOnline.value = response.status === 200
  } catch (error) {
    console.error('Backend connection failed:', error)
    isBackendOnline.value = false
  } finally {
    checkingConnection.value = false
  }
}

async function handleNewGame() {
  if (!isNewGameValid.value) return
  
  isLoading.value = true
  try {
    await gameStore.startGame(newGameForm.value.name.trim(), newGameForm.value.balance)
    router.push('/game')
  } catch (error) {
    console.error('Error al iniciar nuevo juego:', error)
    alert(error instanceof Error ? error.message : 'Error al iniciar el juego')
  } finally {
    isLoading.value = false
  }
}

async function handleLoadGame() {
  if (!isLoadGameValid.value) return
  
  isLoading.value = true
  try {
    const success = await gameStore.loadGame(loadGameForm.value.name.trim())
    if (success) {
      router.push('/game')
    } else {
      alert('No se pudo cargar la partida. Verifica el nombre del jugador.')
    }
  } catch (error) {
    console.error('Error al cargar juego:', error)
    alert(error instanceof Error ? error.message : 'Error al cargar el juego')
  } finally {
    isLoading.value = false
  }
}

// Verificar conexión al montar el componente
onMounted(() => {
  checkBackendConnection()
})

function changeLanguage() {
  locale.value = currentLocale.value
}
</script>