import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { RouletteNumber, BetRequest, BetResult } from '@/lib/roulette'
import { validateBet } from '@/lib/roulette'
import { rouletteApi, userApi } from '@/lib/api'

export const useGameStore = defineStore('game', () => {
  // Estado
  const playerName = ref<string>('')
  const balance = ref<number>(0)
  const gameStarted = ref<boolean>(false)
  const history = ref<(RouletteNumber & { timestamp?: number })[]>([])
  const isSpinning = ref<boolean>(false)
  const lastResult = ref<BetResult | null>(null)
  const showResultModal = ref<boolean>(false)

  // Getters
  const hasSaveData = computed(() => {
    return localStorage.getItem('vegas-edge-save') !== null
  })

  const canBet = computed(() => {
    return gameStarted.value && balance.value > 0 && !isSpinning.value
  })

  const recentHistory = computed(() => {
    return history.value.slice(-10).reverse()
  })

  // Actions
  async function startGame(name: string, initialBalance: number) {
    // Crear usuario en el backend - REQUERIDO
    await userApi.saveUserBalance({
      userName: name,
      balance: initialBalance
    })
    
    playerName.value = name
    balance.value = initialBalance
    gameStarted.value = true
    history.value = []
    lastResult.value = null
    showResultModal.value = false
    
    // Guardar en localStorage
    saveGame()
  }

  async function loadGame(name: string) {
    // Verificar si el usuario existe en el backend - REQUERIDO
    const exists = await userApi.userExists(name)
    if (!exists) {
      throw new Error('Usuario no encontrado en la base de datos')
    }

    // Obtener saldo del backend - REQUERIDO
    const userData = await userApi.getUserBalance(name)
    
    playerName.value = userData.userName
    balance.value = userData.balance
    gameStarted.value = true
    history.value = [] // El historial se mantiene local
    lastResult.value = null
    showResultModal.value = false
    
    return true
  }

  function saveGame() {
    if (gameStarted.value) {
      const saveData = {
        playerName: playerName.value,
        balance: balance.value,
        history: history.value,
        timestamp: Date.now()
      }
      localStorage.setItem('vegas-edge-save', JSON.stringify(saveData))
    }
  }

  function endGame() {
    playerName.value = ''
    balance.value = 0
    gameStarted.value = false
    history.value = []
    isSpinning.value = false
    lastResult.value = null
    showResultModal.value = false
    localStorage.removeItem('vegas-edge-save')
  }

  function updateBalance(newBalance: number) {
    balance.value = newBalance
    saveGame()
  }

  async function handleSpin(betRequest: BetRequest): Promise<BetResult | null> {
    if (!canBet.value) {
      return null
    }

    // Agregar el nombre del jugador a la apuesta y convertir colores a español
    const completeBetRequest: BetRequest = {
      ...betRequest,
      userName: playerName.value,
      color: betRequest.color === 'red' ? 'rojo' : betRequest.color === 'black' ? 'negro' : betRequest.color
    }

    // Validar la apuesta
    const validation = validateBet(completeBetRequest)
    if (!validation.valid) {
      throw new Error(validation.error || 'Apuesta inválida')
    }

    // Verificar saldo suficiente
    if (balance.value < betRequest.betAmount) {
      throw new Error('Saldo insuficiente para realizar la apuesta')
    }

    try {
      isSpinning.value = true
      
      // Simular delay del giro
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Procesar la apuesta en el backend
      console.log('Sending bet request:', completeBetRequest) // Debug
      const result = await rouletteApi.processBet(completeBetRequest, balance.value)
      console.log('Received result from backend:', result) // Debug
      
      // Actualizar estado
      balance.value = result.newBalance
      const historyEntry = {
        ...result.rouletteResult,
        timestamp: Date.now()
      }
      console.log('Adding to history:', historyEntry) // Debug
      history.value.push(historyEntry)
      lastResult.value = result
      showResultModal.value = true
      
      // Guardar partida
      saveGame()
      
      return result
    } catch (error) {
      console.error('Error al procesar la apuesta:', error)
      throw error
    } finally {
      isSpinning.value = false
    }
  }

  function closeResultModal() {
    showResultModal.value = false
    lastResult.value = null
  }

  function clearHistory() {
    history.value = []
    saveGame()
  }

  // Función para integrar con el backend .NET
  async function syncWithBackend() {
    if (!gameStarted.value) return

    try {
      // Aquí se harían las llamadas al backend .NET
      // Por ahora solo guardamos localmente
      saveGame()
    } catch (error) {
      console.error('Error al sincronizar con el backend:', error)
    }
  }

  return {
    // Estado
    playerName,
    balance,
    gameStarted,
    history,
    isSpinning,
    lastResult,
    showResultModal,
    
    // Getters
    hasSaveData,
    canBet,
    recentHistory,
    
    // Actions
    startGame,
    loadGame,
    saveGame,
    endGame,
    updateBalance,
    handleSpin,
    closeResultModal,
    clearHistory,
    syncWithBackend
  }
})
