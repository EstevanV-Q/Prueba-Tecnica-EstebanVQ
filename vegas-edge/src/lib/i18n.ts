import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    app: {
      title: 'Vegas Edge',
      subtitle: 'Exclusive Night Casino',
      tagline: 'Experience the thrill of the roulette wheel',
      language: 'Language',
      player: 'Player',
      balance: 'Balance',
      save: 'Save',
      endGame: 'End Game',
      playerLabel: 'Player',
      balanceLabel: 'Balance'
    },
    player: {
      name: 'Player Name',
      balance: 'Balance',
      newGame: 'New Game',
      loadGame: 'Load Game',
      startGame: 'Start Game',
      enterName: 'Enter your name',
      enterBalance: 'Enter initial balance',
      minBalance: 'Minimum balance: $100',
      maxBalance: 'Maximum balance: $10,000'
    },
  game: {
    placeBet: 'Place Your Bet',
    roulette: 'Roulette Wheel',
    betAmount: 'Bet Amount',
    betType: 'Bet Type',
    color: 'Color',
    number: 'Number',
    spin: 'Spin Roulette',
    spinning: 'Spinning...',
    lastResult: 'Last Result',
    winningNumber: 'Winning Number',
    winner: 'Winner',
    resultMessage: 'The Result Is',
    placeBetToStart: 'Place your bet to start',
    history: 'Game History',
    clearHistory: 'Clear History',
    saveGame: 'Save Game',
    endGame: 'End Game',
    rouletteBoard: 'Roulette Board',
    quickBets: 'Quick Bets'
  },
    betting: {
      colorOnly: 'Color Only',
      colorParity: 'Color + Parity',
      specificNumber: 'Specific Number',
      red: 'Red',
      black: 'Black',
      green: 'Green',
      even: 'Even',
      odd: 'Odd',
      selectColor: 'Select Color',
      selectNumber: 'Select Number',
      minBet: 'Minimum bet: $1',
      maxBet: 'Maximum bet: $1000',
      colorOnlyDesc: 'Bet on red or black color only',
      colorParityDesc: 'Bet on color and even/odd',
      specificNumberDesc: 'Bet on a specific number (0-36)'
    },
    color: {
      red: 'Red',
      black: 'Black',
      green: 'Green'
    },
    results: {
      won: 'You Won!',
      lost: 'You Lost',
      prize: 'Prize',
      newBalance: 'New Balance',
      winningNumber: 'Winning Number',
      yourBet: 'Your Bet',
      close: 'Close'
    },
    history: {
      number: 'Number',
      color: 'Color',
      time: 'Time',
      noHistory: 'No games played yet'
    },
    errors: {
      invalidName: 'Please enter a valid name',
      invalidBalance: 'Please enter a valid balance',
      insufficientFunds: 'Insufficient funds',
      invalidBet: 'Invalid bet amount',
      selectColor: 'Please select a color',
      selectNumber: 'Please select a number',
      networkError: 'Network error. Please try again.'
    },
    success: {
      gameSaved: 'Game saved successfully',
      betPlaced: 'Bet placed successfully'
    }
  },
  es: {
    app: {
      title: 'Vegas Edge',
      subtitle: 'Casino Nocturno Exclusivo',
      tagline: 'Experimenta la emoción de la ruleta',
      language: 'Idioma',
      player: 'Jugador',
      balance: 'Saldo',
      save: 'Guardar',
      endGame: 'Terminar Juego',
      playerLabel: 'Jugador',
      balanceLabel: 'Saldo'
    },
    player: {
      name: 'Nombre del Jugador',
      balance: 'Saldo',
      newGame: 'Nuevo Juego',
      loadGame: 'Cargar Juego',
      startGame: 'Iniciar Juego',
      enterName: 'Ingresa tu nombre',
      enterBalance: 'Ingresa saldo inicial',
      minBalance: 'Saldo mínimo: $100',
      maxBalance: 'Saldo máximo: $10,000'
    },
    game: {
      placeBet: 'Realiza tu Apuesta',
      roulette: 'Ruleta',
      betAmount: 'Monto de la Apuesta',
      betType: 'Tipo de Apuesta',
      color: 'Color',
      number: 'Número',
      spin: 'Girar Ruleta',
      spinning: 'Girando...',
      lastResult: 'Último Resultado',
      winningNumber: 'Número Ganador',
      winner: 'Ganador',
      resultMessage: 'El Resultado Es',
      placeBetToStart: 'Haga su apuesta para empezar',
      history: 'Historial de Juegos',
      clearHistory: 'Limpiar Historial',
      saveGame: 'Guardar Juego',
      endGame: 'Terminar Juego',
      rouletteBoard: 'Tablero de Ruleta',
      quickBets: 'Apuestas Rápidas'
    },
    betting: {
      colorOnly: 'Solo Color',
      colorParity: 'Color + Paridad',
      specificNumber: 'Número Específico',
      red: 'Rojo',
      black: 'Negro',
      green: 'Verde',
      even: 'Par',
      odd: 'Impar',
      selectColor: 'Seleccionar Color',
      selectNumber: 'Seleccionar Número',
      minBet: 'Apuesta mínima: $1',
      maxBet: 'Apuesta máxima: $1000',
      colorOnlyDesc: 'Apostar solo por color rojo o negro',
      colorParityDesc: 'Apostar por color y par/impar',
      specificNumberDesc: 'Apostar por un número específico (0-36)'
    },
    color: {
      red: 'Rojo',
      black: 'Negro',
      green: 'Verde'
    },
    results: {
      won: '¡Ganaste!',
      lost: 'Perdiste',
      prize: 'Premio',
      newBalance: 'Nuevo Saldo',
      winningNumber: 'Número Ganador',
      yourBet: 'Tu Apuesta',
      close: 'Cerrar'
    },
    history: {
      number: 'Número',
      color: 'Color',
      time: 'Hora',
      noHistory: 'Aún no has jugado'
    },
    errors: {
      invalidName: 'Por favor ingresa un nombre válido',
      invalidBalance: 'Por favor ingresa un saldo válido',
      insufficientFunds: 'Fondos insuficientes',
      invalidBet: 'Monto de apuesta inválido',
      selectColor: 'Por favor selecciona un color',
      selectNumber: 'Por favor selecciona un número',
      networkError: 'Error de red. Por favor intenta de nuevo.'
    },
    success: {
      gameSaved: 'Juego guardado exitosamente',
      betPlaced: 'Apuesta realizada exitosamente'
    }
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages
})

export default i18n
