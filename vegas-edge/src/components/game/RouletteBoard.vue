<template>
  <!-- 🎲 BETTING BOARD - TABLA COMPLETA DE RULETA -->
  <div class="betting-board-container">
    <!-- Barra Verde Vertical con Cero -->
    <div class="green-vertical-bar">
      <div
        :class="[
          'zero-in-bar',
          { 'winning-number': winningNumber?.number === 0 },
          { 'spinning-highlight': isSpinning && currentSpinNumber === 0 }
        ]"
      >
        0
      </div>
    </div>
    
    <!-- Área Principal de la Tabla -->
    <div class="betting-table-area">
      <!-- Tabla Completa de Números 1-36 -->
      <div class="betting-table">
        <!-- Fila 1: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36 -->
        <div class="betting-row">
          <div
            v-for="number in firstRow"
            :key="number.number"
            :class="[
              'betting-cell',
              `betting-${number.color}`,
              { 'winning-number': winningNumber?.number === number.number },
              { 'spinning-highlight': isSpinning && currentSpinNumber === number.number }
            ]"
          >
            {{ number.number }}
          </div>
        </div>

        <!-- Fila 2: 2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35 -->
        <div class="betting-row">
          <div
            v-for="number in secondRow"
            :key="number.number"
            :class="[
              'betting-cell',
              `betting-${number.color}`,
              { 'winning-number': winningNumber?.number === number.number },
              { 'spinning-highlight': isSpinning && currentSpinNumber === number.number }
            ]"
          >
            {{ number.number }}
          </div>
        </div>

        <!-- Fila 3: 1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34 -->
        <div class="betting-row">
          <div
            v-for="number in thirdRow"
            :key="number.number"
            :class="[
              'betting-cell',
              `betting-${number.color}`,
              { 'winning-number': winningNumber?.number === number.number },
              { 'spinning-highlight': isSpinning && currentSpinNumber === number.number }
            ]"
          >
            {{ number.number }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
// import { useI18n } from 'vue-i18n' // Comentado - no se usa actualmente
import type { RouletteNumber } from '@/lib/roulette'
import { createRouletteNumber, ROULETTE_NUMBERS_ORDER } from '@/lib/roulette'

// const { t } = useI18n() // Comentado - no se usa actualmente

// Props
interface Props {
  winningNumber?: RouletteNumber | null
  isSpinning?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  winningNumber: null,
  isSpinning: false
})

// Estado para animación de giro
const currentSpinNumber = ref<number | null>(null)
const spinAnimationInterval = ref<ReturnType<typeof setTimeout> | null>(null)

// Organizar números en filas para tabla de ruleta completa
const firstRow = computed(() => {
  const numbers = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36]
  return numbers.map(num => createRouletteNumber(num))
})

const secondRow = computed(() => {
  const numbers = [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35]
  return numbers.map(num => createRouletteNumber(num))
})

const thirdRow = computed(() => {
  const numbers = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34]
  return numbers.map(num => createRouletteNumber(num))
})


// Animación durante el giro
function startSpinAnimation() {
  if (!props.isSpinning) return

  let currentIndex = 0
  
  const animate = () => {
    if (props.isSpinning) {
      const numberValue = ROULETTE_NUMBERS_ORDER[currentIndex]
      currentSpinNumber.value = numberValue
      
      currentIndex = (currentIndex + 1) % ROULETTE_NUMBERS_ORDER.length
      
      spinAnimationInterval.value = setTimeout(animate, 150)
    } else {
      currentSpinNumber.value = null
    }
  }
  
  animate()
}

function stopSpinAnimation() {
  if (spinAnimationInterval.value) {
    clearTimeout(spinAnimationInterval.value)
    spinAnimationInterval.value = null
  }
  currentSpinNumber.value = null
}

// Watchers
watch(() => props.isSpinning, (newValue) => {
  if (newValue) {
    startSpinAnimation()
  } else {
    stopSpinAnimation()
  }
})

// Cleanup
import { onUnmounted } from 'vue'
onUnmounted(() => {
  stopSpinAnimation()
})
</script>

<!-- Estilos en main.css como parte del sistema de diseño -->
