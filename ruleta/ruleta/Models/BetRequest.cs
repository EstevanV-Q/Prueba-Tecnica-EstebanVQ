using System.ComponentModel.DataAnnotations;

namespace ruleta.Models
{
    public class BetRequest
    {
        [Required]
        public string UserName { get; set; } = string.Empty;
        
        [Required]
        [Range(0.01, double.MaxValue, ErrorMessage = "El monto de la apuesta debe ser mayor a 0")]
        public decimal BetAmount { get; set; }
        
        [Required]
        public BetType BetType { get; set; }
        
        public string? Color { get; set; }
        public string? Parity { get; set; }  // "even" o "odd" para tipo 2
        public int? Number { get; set; }
    }

    public enum BetType
    {
        Color = 1,           // Apuesta por color (rojo o negro)
        ColorParity = 2,     // Apuesta por pares/impares de un color
        SpecificNumber = 3   // Apuesta por número y color específicos
    }
}
