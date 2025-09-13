<template>
  <!-- 🎰 BETTING CONTROLS - ELEGANTE -->
  <div class="betting-panel-elegant">
    <!-- Header Elegante -->
    <div class="betting-header-elegant">
      <h3 class="betting-title-elegant">{{ $t('game.placeBet') }}</h3>
      <p class="betting-subtitle-elegant">Choose your bet type and amount, then spin the wheel.</p>
    </div>

    <form @submit.prevent="handleSubmit" class="betting-form-elegant">
      <!-- 💰 MONTO DE APUESTA - ELEGANTE -->
      <section class="betting-section-elegant">
        <div class="amount-selector-elegant">
          <div class="amount-header-elegant">
            <DollarSign class="amount-icon-elegant" />
            <span class="amount-label-elegant">Monto de Apuesta</span>
          </div>
          
          <div class="amount-controls-elegant">
            <!-- Quick Amount Buttons -->
            <div class="amount-chips-elegant">
              <button
                v-for="amount in quickBetAmounts"
                :key="amount"
                type="button"
                @click="betForm.amount = amount"
                :class="[
                  'amount-chip-elegant',
                  betForm.amount === amount ? 'amount-chip-selected' : ''
                ]"
              >
                <span class="chip-symbol">$</span>
                <span class="chip-amount">{{ amount }}</span>
              </button>
            </div>

            <!-- Custom Amount Input -->
            <div class="custom-amount-elegant">
              <div class="input-wrapper-elegant">
                <DollarSign class="input-icon-elegant" />
                <input
                  v-model.number="betForm.amount"
                  type="number"
                  placeholder="Cantidad personalizada"
                  class="amount-input-elegant"
                  min="1"
                  max="1000"
                  step="1"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 🎯 TIPOS DE APUESTA - DROPDOWN ELEGANTE -->
      <section class="betting-section-elegant">
        <div class="bet-type-selector-elegant">
          <button
            type="button"
            @click="toggleBetTypeDropdown"
            class="bet-type-trigger-elegant"
            :class="{ 'bet-type-trigger-open': showBetTypeDropdown }"
          >
            <div class="trigger-content-elegant">
              <Palette v-if="betForm.type === 1" class="trigger-icon-elegant" />
              <Scale v-else-if="betForm.type === 2" class="trigger-icon-elegant" />
              <Target v-else-if="betForm.type === 3" class="trigger-icon-elegant" />
              <div class="trigger-info-elegant">
                <span class="trigger-name-elegant">{{ getCurrentBetTypeName() }}</span>
                <span class="trigger-payout-elegant">{{ getCurrentBetTypePayout() }}</span>
              </div>
            </div>
            <div class="trigger-arrow-elegant" :class="{ 'trigger-arrow-open': showBetTypeDropdown }">
              ▼
            </div>
          </button>

          <div v-if="showBetTypeDropdown" class="bet-type-dropdown-elegant">
            <div class="dropdown-options-elegant">
              <button
                type="button"
                @click="selectBetType(1)"
                class="dropdown-option-elegant"
                :class="{ 'dropdown-option-selected': betForm.type === 1 }"
              >
                <Palette class="option-icon-elegant" />
                <div class="option-content-elegant">
                  <span class="option-name-elegant">Solo Color</span>
                  <span class="option-payout-elegant">2:1</span>
                </div>
                <div class="option-check-elegant" v-if="betForm.type === 1">✓</div>
              </button>

              <button
                type="button"
                @click="selectBetType(2)"
                class="dropdown-option-elegant"
                :class="{ 'dropdown-option-selected': betForm.type === 2 }"
              >
                <Scale class="option-icon-elegant" />
                <div class="option-content-elegant">
                  <span class="option-name-elegant">Color + Paridad</span>
                  <span class="option-payout-elegant">2:1</span>
                </div>
                <div class="option-check-elegant" v-if="betForm.type === 2">✓</div>
              </button>

              <button
                type="button"
                @click="selectBetType(3)"
                class="dropdown-option-elegant"
                :class="{ 'dropdown-option-selected': betForm.type === 3 }"
              >
                <Target class="option-icon-elegant" />
                <div class="option-content-elegant">
                  <span class="option-name-elegant">Número Exacto</span>
                  <span class="option-payout-elegant">36:1</span>
                </div>
                <div class="option-check-elegant" v-if="betForm.type === 3">✓</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 🎨 SELECCIÓN DE COLOR - ELEGANTE -->
      <section v-if="betForm.type === 1 || betForm.type === 2" class="betting-section-elegant">
        <div class="color-selector-elegant">
          <div class="color-header-elegant">
            <Palette class="color-icon-elegant" />
            <span class="color-label-elegant">Selecciona Color</span>
          </div>
          
          <div class="color-options-elegant">
            <button
              type="button"
              @click="betForm.color = 'red'"
              :class="[
                'color-option-elegant',
                betForm.color === 'red' ? 'color-option-selected' : ''
              ]"
            >
              <div class="color-circle-elegant red-circle">
                <span class="color-letter">R</span>
              </div>
              <div class="color-info-elegant">
                <span class="color-name-elegant">Rojo</span>
                <span class="color-numbers-elegant">1, 3, 5, 7, 9...</span>
              </div>
              <div v-if="betForm.color === 'red'" class="color-check-elegant">
                ✓
              </div>
            </button>
            
            <button
              type="button"
              @click="betForm.color = 'black'"
              :class="[
                'color-option-elegant',
                betForm.color === 'black' ? 'color-option-selected' : ''
              ]"
            >
              <div class="color-circle-elegant black-circle">
                <span class="color-letter">N</span>
              </div>
              <div class="color-info-elegant">
                <span class="color-name-elegant">Negro</span>
                <span class="color-numbers-elegant">2, 4, 6, 8, 10...</span>
              </div>
              <div v-if="betForm.color === 'black'" class="color-check-elegant">
                ✓
              </div>
            </button>
          </div>
        </div>
      </section>

      <!-- 🔢 SELECCIÓN DE PARIDAD - ELEGANTE -->
      <section v-if="betForm.type === 2" class="betting-section-elegant">
        <div class="parity-selector-elegant">
          <div class="parity-header-elegant">
            <Scale class="parity-icon-elegant" />
            <span class="parity-label-elegant">Selecciona Paridad</span>
          </div>
          
          <div class="parity-options-elegant">
            <button
              type="button"
              @click="betForm.parity = 'even'"
              :class="[
                'parity-option-elegant',
                betForm.parity === 'even' ? 'parity-option-selected' : ''
              ]"
            >
              <div class="parity-circle-elegant even-circle">
                <span class="parity-letter">P</span>
              </div>
              <div class="parity-info-elegant">
                <span class="parity-name-elegant">Par</span>
                <span class="parity-numbers-elegant">2, 4, 6, 8, 10...</span>
              </div>
              <div v-if="betForm.parity === 'even'" class="parity-check-elegant">
                ✓
              </div>
            </button>
            
            <button
              type="button"
              @click="betForm.parity = 'odd'"
              :class="[
                'parity-option-elegant',
                betForm.parity === 'odd' ? 'parity-option-selected' : ''
              ]"
            >
              <div class="parity-circle-elegant odd-circle">
                <span class="parity-letter">I</span>
              </div>
              <div class="parity-info-elegant">
                <span class="parity-name-elegant">Impar</span>
                <span class="parity-numbers-elegant">1, 3, 5, 7, 9...</span>
              </div>
              <div v-if="betForm.parity === 'odd'" class="parity-check-elegant">
                ✓
              </div>
            </button>
          </div>
        </div>
      </section>

      <!-- 🎲 SELECCIÓN DE NÚMERO - ELEGANTE -->
      <section v-if="betForm.type === 3" class="betting-section-elegant">
        <div class="number-selector-elegant">
          <div class="number-header-elegant">
            <Target class="number-icon-elegant" />
            <span class="number-label-elegant">Selecciona Número (0-36)</span>
          </div>
          
          <div class="number-grid-elegant">
            <button
              v-for="number in availableNumbers"
              :key="number.number"
              type="button"
              @click="selectNumber(number)"
              :class="[
                'number-button-elegant',
                `number-${number.color}`,
                betForm.number === number.number ? 'number-selected' : ''
              ]"
            >
              <span class="number-value-elegant">{{ number.number }}</span>
              <div v-if="betForm.number === number.number" class="number-check-elegant">
                ✓
              </div>
            </button>
          </div>
        </div>
      </section>

      <!-- 🎰 BOTÓN DE APUESTA - ELEGANTE -->
      <section class="betting-action-elegant">
        <!-- Resumen de Apuesta -->
        <div v-if="canPlaceBet" class="bet-summary-elegant">
          <div class="summary-item-elegant">
            <span class="summary-label-elegant">Apuesta:</span>
            <span class="summary-value-elegant">${{ betForm.amount }}</span>
          </div>
          <div class="summary-item-elegant">
            <span class="summary-label-elegant">Tipo:</span>
            <span class="summary-value-elegant">{{ getCurrentBetTypeName() }}</span>
          </div>
          <div v-if="betForm.color" class="summary-item-elegant">
            <span class="summary-label-elegant">Color:</span>
            <span class="summary-value-elegant">{{ betForm.color === 'red' ? 'Rojo' : 'Negro' }}</span>
          </div>
          <div v-if="betForm.parity" class="summary-item-elegant">
            <span class="summary-label-elegant">Paridad:</span>
            <span class="summary-value-elegant">{{ betForm.parity === 'even' ? 'Par' : 'Impar' }}</span>
          </div>
          <div v-if="betForm.number !== undefined" class="summary-item-elegant">
            <span class="summary-label-elegant">Número:</span>
            <span class="summary-value-elegant">{{ betForm.number }}</span>
          </div>
        </div>

        <!-- Botón Principal -->
        <button
          type="submit"
          :disabled="!canPlaceBet || isSpinning"
          :class="[
            'bet-button-elegant',
            canPlaceBet && !isSpinning ? 'bet-button-enabled' : 'bet-button-disabled'
          ]"
        >
          <div class="button-content-elegant">
            <Dice1 v-if="!isSpinning" class="button-icon-elegant" />
            <div v-else class="spinner-elegant"></div>
            <span class="button-text-elegant">
              {{ isSpinning ? 'Girando...' : 'Place Bet & Spin' }}
            </span>
          </div>
        </button>

        <!-- Error Message -->
        <div v-if="errorMessage" class="error-message-elegant">
          <span class="error-text-elegant">{{ errorMessage }}</span>
        </div>
      </section>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
// import { useI18n } from 'vue-i18n' // Comentado - no se usa actualmente
import { useGameStore } from '@/stores/game'
import type { BetRequest, RouletteNumber } from '@/lib/roulette'
import { getAllRouletteNumbers, validateBet } from '@/lib/roulette'
import { DollarSign, Palette, Scale, Target, Dice1 } from 'lucide-vue-next'

// const { t } = useI18n() // Comentado - no se usa actualmente
const gameStore = useGameStore()

// Props
interface Props {
  canBet: boolean
  isSpinning: boolean
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  placeBet: [betRequest: BetRequest]
}>()

// Estado del componente
const betForm = ref({
  amount: 10,
  type: 1 as 1 | 2 | 3,
  color: 'red' as 'red' | 'black' | undefined, // Valor por defecto
  parity: 'even' as 'even' | 'odd' | undefined, // Paridad por defecto
  number: undefined as number | undefined
})

const errorMessage = ref('')
const showBetTypeDropdown = ref(false)

// Datos
const availableNumbers = ref<RouletteNumber[]>([])
const quickBetAmounts = [10, 25, 50, 100]

// Tipos de apuesta disponibles (comentado para uso futuro)
// const betTypes = [
//   {
//     value: 1,
//     label: t('betting.colorOnly'),
//     description: t('betting.colorOnlyDesc') || 'Win 50% of bet amount'
//   },
//   {
//     value: 2,
//     label: t('betting.colorParity'),
//     description: t('betting.colorParityDesc') || 'Win 100% of bet amount'
//   },
//   {
//     value: 3,
//     label: t('betting.specificNumber'),
//     description: t('betting.specificNumberDesc') || 'Win 300% of bet amount'
//   }
// ]

// Computed
const canPlaceBet = computed(() => {
  if (!props.canBet || props.isSpinning) return false
  if (betForm.value.amount < 1 || betForm.value.amount > 1000) return false
  if (betForm.value.type === 1) {
    return betForm.value.color !== undefined
  }
  if (betForm.value.type === 2) {
    return betForm.value.color !== undefined && betForm.value.parity !== undefined
  }
  if (betForm.value.type === 3) {
    return betForm.value.color !== undefined && betForm.value.number !== undefined
  }
  return false
})

// Métodos
function selectNumber(number: RouletteNumber) {
  betForm.value.number = number.number
  betForm.value.color = number.color as 'red' | 'black'
}

function toggleBetTypeDropdown() {
  showBetTypeDropdown.value = !showBetTypeDropdown.value
}

function selectBetType(type: 1 | 2 | 3) {
  betForm.value.type = type
  showBetTypeDropdown.value = false
}

function getCurrentBetTypeName(): string {
  switch (betForm.value.type) {
    case 1: return 'Solo Color'
    case 2: return 'Color + Paridad'
    case 3: return 'Número Exacto'
    default: return 'Selecciona tipo'
  }
}

function getCurrentBetTypePayout(): string {
  switch (betForm.value.type) {
    case 1: return '2:1'
    case 2: return '2:1'
    case 3: return '36:1'
    default: return ''
  }
}

// Funciones comentadas para uso futuro
// function getBetTypeName(): string {
//   switch (betForm.value.type) {
//     case 1: return 'Solo Color'
//     case 2: return 'Color + Paridad'
//     case 3: return 'Número Exacto'
//     default: return ''
//   }
// }

// function calculatePossibleWin(): number {
//   const amount = betForm.value.amount
//   switch (betForm.value.type) {
//     case 1: return amount * 2  // 2:1
//     case 2: return amount * 3  // 3:1
//     case 3: return amount * 36 // 36:1
//     default: return 0
//   }
// }

function handleSubmit() {
  if (!canPlaceBet.value) return

  errorMessage.value = ''

  const betRequest: BetRequest = {
    userName: gameStore.playerName || '', // Obtener del store
    betAmount: betForm.value.amount,
    betType: betForm.value.type,
    color: betForm.value.color,
    parity: betForm.value.parity,
    number: betForm.value.number
  }

  // Debug: Log de la apuesta antes de validar
  console.log('BettingControls - Apuesta antes de validar:', betRequest)
  console.log('BettingControls - Formulario actual:', betForm.value)
  console.log('BettingControls - Color específico:', betForm.value.color)
  console.log('BettingControls - Tipo de apuesta:', betForm.value.type)
  console.log('BettingControls - ¿Es color válido?', betForm.value.color && ['red', 'black'].includes(betForm.value.color))
  
  // Validar la apuesta
  const validation = validateBet(betRequest)
  if (!validation.valid) {
    console.log('BettingControls - Error de validación:', validation.error)
    console.log('BettingControls - Detalles del error:', {
      userName: betRequest.userName,
      betAmount: betRequest.betAmount,
      betType: betRequest.betType,
      color: betRequest.color,
      number: betRequest.number
    })
    errorMessage.value = validation.error || 'Invalid bet'
    return
  }

  // Emitir evento
  emit('placeBet', betRequest)
}

// Inicializar números disponibles
function initializeNumbers() {
  availableNumbers.value = getAllRouletteNumbers()
}

// Watchers
watch(() => betForm.value.type, (newType) => {
  // Resetear selecciones cuando cambia el tipo
  if (newType === 1 || newType === 2) {
    betForm.value.number = undefined
    // No resetear color para mantener la selección
  } else if (newType === 3) {
    betForm.value.number = undefined
    // No resetear color para mantener la selección
  }
})

watch(() => props.isSpinning, (newValue, oldValue) => {
  // Resetear formulario cuando termina el giro
  if (oldValue && !newValue) {
    betForm.value.amount = 10
    betForm.value.type = 1
    betForm.value.color = 'red' // Mantener color por defecto
    betForm.value.parity = 'even' // Mantener paridad por defecto
    betForm.value.number = undefined
    errorMessage.value = ''
  }
})

// Inicializar al montar
initializeNumbers()
</script>

