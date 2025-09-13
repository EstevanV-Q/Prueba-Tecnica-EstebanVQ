import axios from 'axios'
import type { BetRequest, BetResult, UserBalanceRequest, UserBalanceResponse } from './roulette'
import { spinRoulette, processBet } from './roulette'
import { getApiBaseUrl, isOfflineMode } from '../config/api'

// Configuración de la API
const API_BASE_URL = getApiBaseUrl()
const OFFLINE_MODE = isOfflineMode()

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
})

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error)
    
    // Manejar errores específicos
    if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
      throw new Error('No se puede conectar con el servidor. Verifica que el backend esté ejecutándose.')
    }
    
    if (error.response?.status === 404) {
      throw new Error('Endpoint no encontrado. Verifica la configuración del backend.')
    }
    
    if (error.response?.status >= 500) {
      throw new Error('Error interno del servidor.')
    }
    
    throw error
  }
)

// API de la Ruleta
export const rouletteApi = {
  // Girar la ruleta
  async spinRoulette(): Promise<ReturnType<typeof spinRoulette>> {
    if (OFFLINE_MODE) {
      return spinRoulette()
    }
    const response = await api.get('/roulette/spin')
    return response.data
  },

  // Procesar una apuesta
  async processBet(betRequest: BetRequest, currentBalance?: number): Promise<BetResult> {
    if (OFFLINE_MODE) {
      // Simular procesamiento offline
      const rouletteResult = spinRoulette()
      return processBet(betRequest, currentBalance || 1000, rouletteResult) // Usar saldo actual o 1000 por defecto
    }
    const response = await api.post('/roulette/bet', betRequest)
    return response.data
  }
}

// API de Usuario
export const userApi = {
  // Guardar o actualizar saldo de usuario
  async saveUserBalance(request: UserBalanceRequest): Promise<UserBalanceResponse> {
    if (OFFLINE_MODE) {
      return {
        userName: request.userName,
        balance: request.balance,
        userExists: false,
        message: 'Usuario creado en modo offline'
      }
    }
    const response = await api.post('/user/balance', request)
    return response.data
  },

  // Obtener saldo de usuario
  async getUserBalance(userName: string): Promise<UserBalanceResponse> {
    if (OFFLINE_MODE) {
      return {
        userName: userName,
        balance: 1000,
        userExists: true,
        message: 'Saldo obtenido en modo offline'
      }
    }
    const response = await api.get(`/user/balance/${userName}`)
    return response.data
  },

  // Verificar si usuario existe
  async userExists(userName: string): Promise<boolean> {
    if (OFFLINE_MODE) {
      return true // Simular que siempre existe en modo offline
    }
    const response = await api.get(`/user/exists/${userName}`)
    return response.data.exists
  }
}

export default api
