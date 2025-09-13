import { createRouter, createWebHistory } from 'vue-router'
import { useGameStore } from '@/stores/game'
import PlayerSetup from '@/components/game/PlayerSetup.vue'
import GameInterface from '@/components/game/GameInterface.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'setup',
      component: PlayerSetup,
    },
    {
      path: '/game',
      name: 'game',
      component: GameInterface,
      beforeEnter: (to, from, next) => {
        const gameStore = useGameStore()
        if (gameStore.gameStarted) {
          next()
        } else {
          next('/')
        }
      }
    },
  ],
})

export default router
