// Lógica de la ruleta - Reutilizable desde React/Next.js

export interface RouletteNumber {
  number: number;
  color: 'red' | 'black' | 'green';
  isEven: boolean;
  isOdd: boolean;
}

export interface BetRequest {
  userName: string;
  betAmount: number;
  betType: 1 | 2 | 3; // Color, Color+Paridad, Número específico
  color?: 'red' | 'black' | 'rojo' | 'negro';
  parity?: 'even' | 'odd'; // Solo para tipo 2
  number?: number;
}

export interface BetResult {
  won: boolean;
  prizeAmount: number;
  newBalance: number;
  rouletteResult: RouletteNumber;
  message: string;
}

export interface UserBalanceRequest {
  userName: string;
  balance: number;
}

export interface UserBalanceResponse {
  userName: string;
  balance: number;
  userExists: boolean;
  message: string;
}

// Números rojos de la ruleta
const RED_NUMBERS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];

// Números negros de la ruleta
const BLACK_NUMBERS = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];

// Número verde (0)
const GREEN_NUMBER = 0;

// Orden de los números en la ruleta europea (para animación de giro)
export const ROULETTE_NUMBERS_ORDER = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
];

/**
 * Genera un número aleatorio de la ruleta (0-36)
 */
export function generateRouletteNumber(): number {
  return Math.floor(Math.random() * 37);
}

/**
 * Determina el color de un número de la ruleta
 */
export function getNumberColor(number: number): 'red' | 'black' | 'green' {
  if (number === GREEN_NUMBER) return 'green';
  if (RED_NUMBERS.includes(number)) return 'red';
  if (BLACK_NUMBERS.includes(number)) return 'black';
  throw new Error(`Número inválido: ${number}`);
}

/**
 * Crea un objeto RouletteNumber completo
 */
export function createRouletteNumber(number: number): RouletteNumber {
  const color = getNumberColor(number);
  const isEven = number !== 0 && number % 2 === 0;
  const isOdd = number !== 0 && number % 2 === 1;

  return {
    number,
    color,
    isEven,
    isOdd,
  };
}

/**
 * Simula un giro de la ruleta
 */
export function spinRoulette(): RouletteNumber {
  const number = generateRouletteNumber();
  return createRouletteNumber(number);
}

/**
 * Calcula las ganancias según el tipo de apuesta
 */
export function calculateWinnings(
  betAmount: number,
  betType: 1 | 2 | 3,
  rouletteResult: RouletteNumber,
  betColor?: 'red' | 'black' | 'rojo' | 'negro',
  betNumber?: number,
  betParity?: 'even' | 'odd'
): { won: boolean; prizeAmount: number } {
  let won = false;
  let prizeAmount = 0;

  // Convertir colores en español a inglés para comparación
  const normalizedColor = betColor === 'rojo' ? 'red' : betColor === 'negro' ? 'black' : betColor;

  switch (betType) {
    case 1: // Apuesta por color
      if (normalizedColor && rouletteResult.color === normalizedColor && rouletteResult.number !== 0) {
        won = true;
        prizeAmount = betAmount * 2; // Gana el doble (1:1)
      }
      break;

    case 2: // Apuesta por color y paridad
      if (normalizedColor && betParity && rouletteResult.number !== 0) {
        const colorMatch = rouletteResult.color === normalizedColor;
        const parityMatch = (betParity === 'even' && rouletteResult.isEven) || 
                           (betParity === 'odd' && rouletteResult.isOdd);
        
        if (colorMatch && parityMatch) {
          won = true;
          prizeAmount = betAmount * 2; // Gana el doble (1:1)
        }
      }
      break;

    case 3: // Apuesta por número y color específicos
      console.log(`calculateWinnings - Tipo 3: Número esperado: ${betNumber}, Número resultado: ${rouletteResult.number}`);
      console.log(`calculateWinnings - Tipo 3: Color esperado: ${betColor}, Color resultado: ${rouletteResult.color}`);
      
      if (betColor && betNumber !== undefined && 
          rouletteResult.color === betColor && 
          rouletteResult.number === betNumber) {
        won = true;
        prizeAmount = betAmount * 36; // Gana 36 veces (35:1)
        console.log(`calculateWinnings - Tipo 3: ¡GANÓ! Premio: ${prizeAmount} (Apuesta: ${betAmount} x 36)`);
      } else {
        console.log('calculateWinnings - Tipo 3: No ganó');
      }
      break;
  }

  return { won, prizeAmount };
}

/**
 * Procesa una apuesta completa
 */
export function processBet(
  betRequest: BetRequest,
  currentBalance: number,
  rouletteResult: RouletteNumber
): BetResult {
  // Verificar que el usuario tenga suficiente saldo
  if (currentBalance < betRequest.betAmount) {
    return {
      won: false,
      prizeAmount: 0,
      newBalance: currentBalance,
      rouletteResult,
      message: 'Saldo insuficiente para realizar la apuesta'
    };
  }

  // Calcular ganancias
  const { won, prizeAmount } = calculateWinnings(
    betRequest.betAmount,
    betRequest.betType,
    rouletteResult,
    betRequest.color,
    betRequest.number,
    betRequest.parity
  );

  // Actualizar saldo
  const newBalance = currentBalance - betRequest.betAmount + prizeAmount;

  // Crear mensaje
  const message = won 
    ? `¡Ganaste! Premio: $${prizeAmount.toFixed(2)}`
    : `Perdiste $${betRequest.betAmount.toFixed(2)}`;

  return {
    won,
    prizeAmount,
    newBalance,
    rouletteResult,
    message
  };
}

/**
 * Obtiene todos los números de la ruleta con sus colores
 */
export function getAllRouletteNumbers(): RouletteNumber[] {
  const numbers: RouletteNumber[] = [];
  
  // Agregar el 0 (verde)
  numbers.push(createRouletteNumber(0));
  
  // Agregar números del 1 al 36
  for (let i = 1; i <= 36; i++) {
    numbers.push(createRouletteNumber(i));
  }
  
  return numbers;
}

/**
 * Valida una apuesta
 */
export function validateBet(betRequest: BetRequest): { valid: boolean; error?: string } {
  console.log('validateBet - Validando apuesta:', betRequest);
  
  if (!betRequest.userName.trim()) {
    console.log('validateBet - Error: Nombre de usuario requerido');
    return { valid: false, error: 'El nombre de usuario es requerido' };
  }

  if (betRequest.betAmount <= 0) {
    console.log('validateBet - Error: Monto inválido');
    return { valid: false, error: 'El monto de la apuesta debe ser mayor a 0' };
  }

  if (betRequest.betType === 1) {
    console.log('validateBet - Validando tipo 1, color:', betRequest.color);
    if (!betRequest.color || !['red', 'black', 'rojo', 'negro'].includes(betRequest.color)) {
      console.log('validateBet - Error: Color inválido para tipo 1');
      return { valid: false, error: 'Debe seleccionar un color (rojo o negro)' };
    }
  }

  if (betRequest.betType === 2) {
    console.log('validateBet - Validando tipo 2, color:', betRequest.color, 'parity:', betRequest.parity);
    if (!betRequest.color || !['red', 'black', 'rojo', 'negro'].includes(betRequest.color)) {
      console.log('validateBet - Error: Color inválido para tipo 2');
      return { valid: false, error: 'Debe seleccionar un color (rojo o negro)' };
    }
    if (!betRequest.parity || !['even', 'odd'].includes(betRequest.parity)) {
      console.log('validateBet - Error: Paridad inválida para tipo 2');
      return { valid: false, error: 'Debe seleccionar una paridad (par o impar)' };
    }
  }

  if (betRequest.betType === 3) {
    console.log('validateBet - Validando tipo 3, color:', betRequest.color, 'número:', betRequest.number);
    if (!betRequest.color || !['red', 'black', 'rojo', 'negro'].includes(betRequest.color)) {
      console.log('validateBet - Error: Color inválido para tipo 3');
      return { valid: false, error: 'Debe seleccionar un color (rojo o negro)' };
    }
    if (!betRequest.number || betRequest.number < 0 || betRequest.number > 36) {
      console.log('validateBet - Error: Número inválido para tipo 3');
      return { valid: false, error: 'Debe seleccionar un número válido (0-36)' };
    }
  }

  console.log('validateBet - Apuesta válida');
  return { valid: true };
}
