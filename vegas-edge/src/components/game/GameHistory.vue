<template>
  <!-- 🎯 GAME HISTORY - HISTORIAL SIMPLE -->
  <div class="simple-history-container">
    
    <!-- Header Simple -->
    <div class="simple-header">
      <h3 class="simple-title">Historial</h3>
      <button v-if="history.length > 0" @click="clearHistory" class="simple-clear">
        <Trash2 :size="14" />
      </button>
    </div>

    <!-- Estado Vacío -->
    <div v-if="history.length === 0" class="simple-empty">
      <p class="empty-text">No spins have been recorded yet.</p>
    </div>

    <!-- Grid de Números Simples -->
    <div v-else class="numbers-grid">
      <div
        v-for="(result, index) in history"
        :key="index"
        :class="[
          'simple-number',
          `simple-${result.color}`,
          { 'latest-result': index === 0 }
        ]"
      >
        {{ result.number }}
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import type { RouletteNumber } from '@/lib/roulette'
import { Trash2 } from 'lucide-vue-next'

// Props
interface Props {
  history: (RouletteNumber & { timestamp?: number })[]
}

defineProps<Props>()

// Emits
const emit = defineEmits<{
  clearHistory: []
}>()

function clearHistory() {
  emit('clearHistory')
}
</script>
