// Configuración de la API
export const API_CONFIG = {
  // Cambia esta URL según tu backend
  BASE_URL: 'http://localhost:5122/api',
  
  // Modo offline para desarrollo (sin backend)
  OFFLINE_MODE: false,
  
  // Timeout para las peticiones
  TIMEOUT: 10000
}

// Función para obtener la URL base
export function getApiBaseUrl(): string {
  return (import.meta as ImportMeta).env?.VITE_API_BASE_URL || API_CONFIG.BASE_URL
}

// Función para verificar si está en modo offline
export function isOfflineMode(): boolean {
  return (import.meta as ImportMeta).env?.VITE_OFFLINE_MODE === 'true' || API_CONFIG.OFFLINE_MODE
}
