<template>
  <div class="vip-layout">
    <!-- Header VIP - Rediseñado con Flex Layout -->
    <header class="vip-header-new">
      <!-- Contenido Izquierdo (Branding) -->
      <div class="vip-branding">
        <div class="vip-logo-container">
          <Dice1 class="vip-logo-icon" />
        </div>
        <h1 class="vip-title-new">
          {{ $t('app.title') }}
        </h1>
      </div>
      
      <!-- Contenido Derecho (Información y Acciones) -->
      <div class="vip-header-actions">
        <!-- Sección de Usuario -->
        <div class="vip-user-info">
          <User class="vip-info-icon" />
          <span class="vip-user-label">{{ $t('app.playerLabel') }}:</span>
          <span class="vip-user-name">{{ gameStore.playerName }}</span>
        </div>
        
        <!-- Sección de Saldo -->
        <div class="vip-balance-info">
          <Wallet class="vip-info-icon" />
          <span class="vip-balance-label">{{ $t('app.balanceLabel') }}:</span>
          <span class="vip-balance-amount">${{ gameStore.balance.toLocaleString() }}</span>
        </div>
        
        <!-- Botones de Acción -->
        <div class="vip-action-buttons">
          <!-- Botón de Idioma -->
          <div class="vip-language-dropdown">
            <button class="vip-button-outline-sm">
              <Globe class="vip-button-icon" />
            </button>
            <select
              v-model="currentLocale"
              @change="changeLanguage"
              class="vip-language-select"
            >
              <option value="en">{{ $t('app.language') }}: English</option>
              <option value="es">{{ $t('app.language') }}: Español</option>
            </select>
          </div>
          
          <!-- Botón Save -->
          <button class="vip-button-outline-sm">
            <Save class="vip-button-icon" />
            <span class="vip-button-text">{{ $t('app.save') }}</span>
          </button>
          
          <!-- Botón End Game -->
          <button 
            @click="handleEndGame"
            class="vip-button-destructive-sm"
          >
            <LogOut class="vip-button-icon" />
            <span class="vip-button-text">{{ $t('game.endGame') }}</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Grid Principal del Juego VIP -->
    <div class="vip-game-grid">
      <!-- Área de la Ruleta -->
      <div class="vip-roulette-area vip-card">
        <h2 class="vip-heading">
          Roulette Table
        </h2>
        
        <!-- Roulette Wheel -->
        <RouletteWheel
          ref="rouletteWheelRef"
          :is-spinning="gameStore.isSpinning"
          :winning-number="lastWinningNumber"
          @spin-complete="handleSpinComplete"
        />
      </div>

      <!-- Controles de Apuesta -->
      <div class="vip-betting-controls vip-card">
        <h3 class="vip-heading">
          Place Your Bets
        </h3>
        
        <BettingControls
          :can-bet="gameStore.canBet"
          :is-spinning="gameStore.isSpinning"
          @place-bet="handlePlaceBet"
        />
      </div>

      <!-- Historial de Juegos -->
      <div class="vip-game-history vip-card">
        <div class="flex items-center justify-between mb-4">
          <h3 class="vip-heading">
            Spin History
          </h3>
          <button
            @click="gameStore.clearHistory"
            class="vip-button-secondary text-sm"
          >
            {{ $t('game.clearHistory') }}
          </button>
        </div>
        
        <GameHistory :history="gameStore.recentHistory" />
      </div>

      <!-- Tablero de Números de Ruleta -->
      <div class="vip-roulette-board vip-card">
        <h3 class="vip-heading">
          Betting Board
        </h3>
        
        <RouletteBoard
          :winning-number="lastWinningNumber"
          :is-spinning="gameStore.isSpinning"
        />
      </div>
    </div>

    <!-- Result Modal -->
    <div
      v-if="gameStore.showResultModal && gameStore.lastResult"
      class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      @click="gameStore.closeResultModal"
    >
      <div
        class="casino-card max-w-md w-full p-6"
        @click.stop
      >
        <div class="text-center">
          <!-- Result Icon -->
          <div class="mb-4">
            <div
              :class="[
                'w-16 h-16 mx-auto rounded-full flex items-center justify-center text-2xl font-bold',
                gameStore.lastResult.won ? 'bg-accent text-background' : 'bg-primary text-text-primary'
              ]"
            >
              {{ gameStore.lastResult.won ? '🎉' : '😞' }}
            </div>
          </div>

          <!-- Result Text -->
          <h3 class="headline-font text-2xl font-bold mb-2">
            {{ gameStore.lastResult.won ? $t('results.won') : $t('results.lost') }}
          </h3>
          
          <p class="text-text-secondary mb-4">
            {{ gameStore.lastResult.message }}
          </p>

          <!-- Winning Number -->
          <div class="mb-4">
            <p class="text-text-muted text-sm mb-2">{{ $t('results.winningNumber') }}</p>
            <div
              :class="[
                'roulette-number mx-auto',
                gameStore.lastResult.rouletteResult.color,
                'winning'
              ]"
            >
              {{ gameStore.lastResult.rouletteResult.number }}
            </div>
          </div>

          <!-- Prize Amount -->
          <div v-if="gameStore.lastResult.won" class="mb-4">
            <p class="text-accent text-xl font-bold">
              {{ $t('results.prize') }}: ${{ gameStore.lastResult.prizeAmount.toFixed(2) }}
            </p>
          </div>

          <!-- New Balance -->
          <div class="mb-6">
            <p class="text-text-muted text-sm mb-1">{{ $t('results.newBalance') }}</p>
            <p class="text-accent text-lg font-bold">
              ${{ gameStore.lastResult.newBalance.toLocaleString() }}
            </p>
          </div>

          <!-- Close Button -->
          <button
            @click="gameStore.closeResultModal"
            class="casino-button w-full py-3"
          >
            {{ $t('results.close') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/game'
import type { BetRequest, RouletteNumber } from '@/lib/roulette'
import { Dice1, User, Wallet, Globe, Save, LogOut } from 'lucide-vue-next'
import RouletteWheel from '../game/RouletteWheel.vue'
import RouletteBoard from '../game/RouletteBoard.vue'
import BettingControls from '../game/BettingControls.vue'
import GameHistory from '../game/GameHistory.vue'

const { locale } = useI18n()
const router = useRouter()
const gameStore = useGameStore()

// Referencias del componente
const rouletteWheelRef = ref<InstanceType<typeof RouletteWheel> | null>(null)

// Estado del componente
const currentLocale = ref(locale.value)
const lastWinningNumber = ref<RouletteNumber | null>(null)

// Computed - comentado para uso futuro
// const canBet = computed(() => gameStore.canBet)

// Métodos
async function handlePlaceBet(betRequest: BetRequest) {
  try {
    const result = await gameStore.handleSpin(betRequest)
    if (result) {
      lastWinningNumber.value = result.rouletteResult
      
      // Iniciar animación de la ruleta con el número ganador
      if (rouletteWheelRef.value) {
        rouletteWheelRef.value.startSpin(result.rouletteResult)
      }
    }
  } catch (error) {
    console.error('Error al procesar apuesta:', error)
    alert(error instanceof Error ? error.message : 'Error desconocido')
  }
}

function handleSpinComplete() {
  // La animación de giro ha terminado
  console.log('Spin animation completed')
  // Aquí podrías mostrar el modal de resultado si es necesario
}

function handleEndGame() {
  if (confirm('¿Estás seguro de que quieres terminar el juego?')) {
    gameStore.endGame()
    router.push('/')
  }
}

function changeLanguage() {
  locale.value = currentLocale.value
}

// Watchers
watch(() => gameStore.gameStarted, (newValue) => {
  if (!newValue) {
    lastWinningNumber.value = null
  }
})
</script>
