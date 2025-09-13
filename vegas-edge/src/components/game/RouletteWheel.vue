<template>
  <!-- 🎰 ROULETTE WHEEL - CORAZÓN VISUAL DEL JUEGO -->
  <div class="roulette-table">
    <!-- Fondo de la Rueda con Resplandor Central -->
    <div class="wheel-background">
      <!-- Resplandor dorado central animado -->
      <div 
        v-motion
        :initial="{ opacity: 0.15, scale: 1 }"
        :animate="glowAnimation"
        class="wheel-glow"
      ></div>
      
      <!-- Puntero Triangular Superior -->
      <div class="wheel-pointer"></div>
      
      <!-- El Círculo Central - Elemento Principal CON ANIMACIONES -->
      <div 
        v-motion
        :initial="{ scale: 1, rotateZ: 0 }"
        :animate="circleAnimation"
        :class="[
          'wheel-circle',
          `wheel-${currentDisplayNumber?.color || 'green'}`,
          { 'wheel-winner': !isSpinning && winningNumber }
        ]"
      >
        <!-- Número Actual - SIN ANIMACIÓN para ver los cambios -->
        <span class="wheel-number">
          {{ currentDisplayNumber?.number ?? '?' }}
        </span>
      </div>
    </div>

    <!-- Texto de Estado Dinámico -->
    <div class="wheel-status">
      <template v-if="isSpinning">
        <p 
          v-motion
          :initial="{ opacity: 0, y: 10 }"
          :enter="{ opacity: 1, y: 0 }"
          class="status-text"
        >
          {{ $t('game.spinning') }}
        </p>
      </template>
      <template v-else-if="winningNumber">
        <p 
          v-motion
          :initial="{ opacity: 0, y: 10 }"
          :enter="{ opacity: 1, y: 0 }"
          class="status-text"
        >
          {{ $t('game.lastResult') }}:
        </p>
        <div 
          v-motion
          :initial="{ opacity: 0, scale: 0.5, y: 20 }"
          :enter="{ opacity: 1, scale: 1, y: 0 }"
          :transition="{ duration: 0.5, ease: 'backOut' }"
          class="result-badge"
        >
          <span 
            :class="[
              'result-number',
              `result-${winningNumber.color}`
            ]"
          >
            {{ winningNumber.number }}
          </span>
          <span class="result-color">
            {{ getColorText(winningNumber.color) }}
          </span>
        </div>
      </template>
      <template v-else>
        <p 
          v-motion
          :initial="{ opacity: 0, y: 10 }"
          :enter="{ opacity: 1, y: 0 }"
          class="status-text"
        >
          Place your bet to start
        </p>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import type { RouletteNumber } from '@/lib/roulette'
import { createRouletteNumber, ROULETTE_NUMBERS_ORDER } from '@/lib/roulette'

const { t } = useI18n()

// Props
interface Props {
  isSpinning: boolean
  winningNumber?: RouletteNumber | null
}

const props = withDefaults(defineProps<Props>(), {
  winningNumber: null
})

// Función helper para obtener el texto del color
function getColorText(color: string): string {
  const colorMap: Record<string, string> = {
    'red': t('color.red'),
    'black': t('color.black'),
    'green': t('color.green')
  }
  return colorMap[color] || color
}

// Emits
const emit = defineEmits<{
  spinComplete: []
}>()

// Estado del componente
const currentDisplayNumber = ref<RouletteNumber | null>(null)
const animationInterval = ref<ReturnType<typeof setTimeout> | null>(null)
const currentIndex = ref(0)

// Computed
const isSpinning = computed(() => props.isSpinning)

// Animaciones reactivas para v-motion
const glowAnimation = computed(() => {
  if (isSpinning.value) {
    return {
      opacity: [0.15, 0.4, 0.15],
      scale: [1, 1.2, 1],
      transition: {
        duration: 0.8,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  }
  return {
    opacity: 0.15,
    scale: 1,
    transition: { duration: 0.3, ease: 'easeOut' }
  }
})

const circleAnimation = computed(() => {
  if (isSpinning.value) {
    return {
      scale: 0.95,
      rotateZ: [0, 360],
      transition: {
        scale: { duration: 0.2, ease: 'easeOut' },
        rotateZ: { duration: 2, repeat: Infinity, ease: 'linear' }
      }
    }
  } else if (!isSpinning.value && props.winningNumber) {
    return {
      scale: 1.1,
      rotateZ: 0,
      transition: {
        duration: 0.4,
        ease: 'backOut'
      }
    }
  }
  return {
    scale: 1,
    rotateZ: 0,
    transition: { duration: 0.3, ease: 'easeOut' }
  }
})

// Métodos
function startSpin(winningNumber: RouletteNumber) {
  if (isSpinning.value) return
  
  console.log('🎰 Iniciando ruleta con número ganador:', winningNumber)
  
  // Iniciar animación estroboscópica con ROULETTE_NUMBERS_ORDER
  currentIndex.value = 0
  
  const animate = () => {
    if (isSpinning.value) {
      // Mostrar número actual de la secuencia
      const numberValue = ROULETTE_NUMBERS_ORDER[currentIndex.value]
      const newNumber = createRouletteNumber(numberValue)
      currentDisplayNumber.value = newNumber
      
      console.log(`🎰 Mostrando número: ${newNumber.number} (${newNumber.color}) - Index: ${currentIndex.value}`)
      
      // Avanzar al siguiente número en la secuencia (bucle infinito)
      currentIndex.value = (currentIndex.value + 1) % ROULETTE_NUMBERS_ORDER.length
      
      // Continuar animación cada 150ms (más lento para ver mejor)
      animationInterval.value = setTimeout(animate, 150)
    } else {
      // Mostrar resultado final
      currentDisplayNumber.value = winningNumber
      
      console.log('✅ Ruleta terminó - resultado final:', winningNumber)
      
      // Emitir evento después de una pequeña pausa
      setTimeout(() => {
        emit('spinComplete')
      }, 500)
    }
  }
  
  // Iniciar animación inmediatamente
  animate()
}

// Exponer función para uso externo
defineExpose({
  startSpin
})

// Cleanup function
function cleanup() {
  if (animationInterval.value) {
    clearTimeout(animationInterval.value)
    animationInterval.value = null
  }
}

// Watchers
watch(() => props.isSpinning, (newValue, oldValue) => {
  console.log(`🎰 Cambio de estado spinning: ${oldValue} → ${newValue}`)
  
  if (newValue && !oldValue) {
    // Comenzó a girar - iniciar animación automáticamente
    console.log('🔥 Iniciando animación automática')
    currentIndex.value = 0
    const animate = () => {
      if (isSpinning.value) {
        const numberValue = ROULETTE_NUMBERS_ORDER[currentIndex.value]
        const newNumber = createRouletteNumber(numberValue)
        currentDisplayNumber.value = newNumber
        
        console.log(`🎰 Auto-mostrando: ${newNumber.number} (${newNumber.color})`)
        
        currentIndex.value = (currentIndex.value + 1) % ROULETTE_NUMBERS_ORDER.length
        animationInterval.value = setTimeout(animate, 150)
      }
    }
    animate()
  } else if (!newValue) {
    cleanup() // Detener animación cuando deje de girar
  }
})

watch(() => props.winningNumber, (newNumber) => {
  if (newNumber && !isSpinning.value) {
    currentDisplayNumber.value = newNumber
  }
})

// Cleanup al desmontar
onUnmounted(() => {
  cleanup()
})

// Inicializar con estado neutro
currentDisplayNumber.value = createRouletteNumber(0)

// ============================================================================
// 🧪 FUNCIÓN DE PRUEBA DE ANIMACIÓN - DOCUMENTADA PARA DESARROLLO
// ============================================================================
// Esta función fue utilizada durante el desarrollo para probar las animaciones
// de la rueda de ruleta sin necesidad de realizar apuestas reales.
// 
// FUNCIONALIDAD:
// - Simula un giro de 3 segundos mostrando números aleatorios
// - Cambia el número cada 150ms para crear efecto de giro
// - Termina mostrando un número fijo (7) como resultado
// - Incluye logs detallados para debugging
//
// USO EN DESARROLLO:
// - Descomentar la función y agregar botón temporal si se necesita
// - Útil para probar cambios en la lógica de animación
// - No afecta el funcionamiento normal del juego
// ============================================================================

/*
function testAnimation() {
  console.log('🧪 Iniciando test de animación')
  
  // Simular giro de 3 segundos
  currentIndex.value = 0
  
  const testAnimate = () => {
    const numberValue = ROULETTE_NUMBERS_ORDER[currentIndex.value]
    const newNumber = createRouletteNumber(numberValue)
    currentDisplayNumber.value = newNumber
    
    console.log(`🧪 Test mostrando: ${newNumber.number} (${newNumber.color})`)
    
    currentIndex.value = (currentIndex.value + 1) % ROULETTE_NUMBERS_ORDER.length
    
    // Continuar por 3 segundos
    if (currentIndex.value < 20) { // ~3 segundos a 150ms cada uno
      setTimeout(testAnimate, 150)
    } else {
      // Mostrar resultado final
      const finalNumber = createRouletteNumber(7) // Número fijo para test
      currentDisplayNumber.value = finalNumber
      console.log('🧪 Test terminado - resultado:', finalNumber)
    }
  }
  
  testAnimate()
}
*/
</script>
