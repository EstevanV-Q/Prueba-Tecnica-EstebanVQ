using ruleta.Interfaces;
using ruleta.Models;

namespace ruleta.Services
{
    public class RouletteService : IRouletteService
    {
        private readonly IUserService _userService;
        private readonly Random _random;

        public RouletteService(IUserService userService)
        {
            _userService = userService;
            _random = new Random();
        }

        public Task<RouletteResult> SpinRouletteAsync()
        {
            // Generar número aleatorio entre 0 y 36
            var number = _random.Next(0, 37);
            
            // Determinar el color
            var color = GetColor(number);
            
            // Determinar si es par o impar
            var isEven = number % 2 == 0;
            var isOdd = !isEven;

            var result = new RouletteResult
            {
                Number = number,
                Color = color,
                IsEven = isEven,
                IsOdd = isOdd
            };

            return Task.FromResult(result);
        }

        public async Task<BetResult> ProcessBetAsync(BetRequest betRequest)
        {
            // Debug: Log de la apuesta recibida
            Console.WriteLine($"DEBUG: BetRequest recibida - Usuario: {betRequest.UserName}, Monto: {betRequest.BetAmount}, Tipo: {betRequest.BetType}, Color: {betRequest.Color}, Paridad: {betRequest.Parity}, Número: {betRequest.Number}");

            // Verificar que el usuario tenga suficiente saldo
            var currentBalance = await _userService.GetUserBalanceAmountAsync(betRequest.UserName);
            Console.WriteLine($"DEBUG: Saldo actual del usuario: {currentBalance}");
            
            if (currentBalance < betRequest.BetAmount)
            {
                return new BetResult
                {
                    Won = false,
                    PrizeAmount = 0,
                    NewBalance = currentBalance,
                    Message = "Saldo insuficiente para realizar la apuesta"
                };
            }

            // Girar la ruleta
            var rouletteResult = await SpinRouletteAsync();
            Console.WriteLine($"DEBUG: Resultado de la ruleta - Número: {rouletteResult.Number}, Color: {rouletteResult.Color}, Par: {rouletteResult.IsEven}");

            // Procesar la apuesta según el tipo
            var (won, prizeAmount) = CalculateBetResult(betRequest, rouletteResult);
            Console.WriteLine($"DEBUG: Resultado de la apuesta - Ganó: {won}, Premio: {prizeAmount}");

            // Calcular nuevo saldo
            var newBalance = currentBalance - betRequest.BetAmount + prizeAmount;
            Console.WriteLine($"DEBUG: Nuevo saldo calculado: {newBalance} (Anterior: {currentBalance} - Apuesta: {betRequest.BetAmount} + Premio: {prizeAmount})");

            // Actualizar el saldo del usuario
            await _userService.UpdateUserBalanceAsync(betRequest.UserName, newBalance);

            return new BetResult
            {
                Won = won,
                PrizeAmount = prizeAmount,
                NewBalance = newBalance,
                RouletteResult = rouletteResult,
                Message = won ? $"¡Ganaste! Premio: ${prizeAmount:F2}" : "Perdiste la apuesta"
            };
        }

        private (bool won, decimal prizeAmount) CalculateBetResult(BetRequest betRequest, RouletteResult rouletteResult)
        {
            switch (betRequest.BetType)
            {
                case BetType.Color:
                    return CalculateColorBet(betRequest, rouletteResult);

                case BetType.ColorParity:
                    return CalculateColorParityBet(betRequest, rouletteResult);

                case BetType.SpecificNumber:
                    return CalculateSpecificNumberBet(betRequest, rouletteResult);

                default:
                    return (false, 0);
            }
        }

        private (bool won, decimal prizeAmount) CalculateColorBet(BetRequest betRequest, RouletteResult rouletteResult)
        {
            if (rouletteResult.Color.Equals(betRequest.Color, StringComparison.OrdinalIgnoreCase) && rouletteResult.Number != 0)
            {
                // Si acierta el color, gana el doble del monto apostado (1:1)
                var prizeAmount = betRequest.BetAmount * 2;
                return (true, prizeAmount);
            }
            return (false, 0);
        }

        private (bool won, decimal prizeAmount) CalculateColorParityBet(BetRequest betRequest, RouletteResult rouletteResult)
        {
            // Verificar que el color coincida y no sea cero
            if (!rouletteResult.Color.Equals(betRequest.Color, StringComparison.OrdinalIgnoreCase) || rouletteResult.Number == 0)
            {
                Console.WriteLine($"CalculateColorParityBet - Color no coincide o es cero. Color esperado: {betRequest.Color}, Color resultado: {rouletteResult.Color}, Número: {rouletteResult.Number}");
                return (false, 0);
            }

            // Verificar que se haya especificado la paridad
            if (string.IsNullOrEmpty(betRequest.Parity))
            {
                Console.WriteLine("CalculateColorParityBet - Error: No se especificó la paridad");
                return (false, 0);
            }

            // Verificar paridad correcta según la selección del usuario
            bool colorMatches = rouletteResult.Color.Equals(betRequest.Color, StringComparison.OrdinalIgnoreCase);
            bool parityMatches = (betRequest.Parity.ToLower() == "even" && rouletteResult.IsEven) || 
                                (betRequest.Parity.ToLower() == "odd" && rouletteResult.IsOdd);
            
            Console.WriteLine($"CalculateColorParityBet - Color coincide: {colorMatches}, Paridad coincide: {parityMatches}");
            Console.WriteLine($"CalculateColorParityBet - Paridad esperada: {betRequest.Parity}, Número es par: {rouletteResult.IsEven}");
            
            if (colorMatches && parityMatches)
            {
                // Si acierta color y paridad, gana el doble del monto apostado (1:1)
                var prizeAmount = betRequest.BetAmount * 2;
                Console.WriteLine($"CalculateColorParityBet - ¡GANÓ! Premio: {prizeAmount}");
                return (true, prizeAmount);
            }

            Console.WriteLine("CalculateColorParityBet - No ganó");
            return (false, 0);
        }

        private (bool won, decimal prizeAmount) CalculateSpecificNumberBet(BetRequest betRequest, RouletteResult rouletteResult)
        {
            Console.WriteLine($"CalculateSpecificNumberBet - Número esperado: {betRequest.Number}, Número resultado: {rouletteResult.Number}");
            Console.WriteLine($"CalculateSpecificNumberBet - Color esperado: {betRequest.Color}, Color resultado: {rouletteResult.Color}");
            
            if (rouletteResult.Number == betRequest.Number && 
                rouletteResult.Color.Equals(betRequest.Color, StringComparison.OrdinalIgnoreCase))
            {
                // Si acierta número y color específicos, gana 36 veces el monto apostado (35:1)
                var prizeAmount = betRequest.BetAmount * 36;
                Console.WriteLine($"CalculateSpecificNumberBet - ¡GANÓ! Premio: {prizeAmount} (Apuesta: {betRequest.BetAmount} x 36)");
                return (true, prizeAmount);
            }
            
            Console.WriteLine("CalculateSpecificNumberBet - No ganó");
            return (false, 0);
        }

        private string GetColor(int number)
        {
            // Números rojos en la ruleta
            var redNumbers = new HashSet<int> { 1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36 };
            
            if (number == 0)
                return "verde"; // El 0 es verde
            else if (redNumbers.Contains(number))
                return "rojo";
            else
                return "negro";
        }
    }
}
