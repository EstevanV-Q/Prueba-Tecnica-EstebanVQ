using System.ComponentModel.DataAnnotations;

namespace ruleta.Models
{
    public class UserBalanceRequest
    {
        [Required]
        [StringLength(100)]
        public string UserName { get; set; } = string.Empty;
        
        [Required]
        [Range(0.01, double.MaxValue, ErrorMessage = "El saldo debe ser mayor a 0")]
        public decimal Balance { get; set; }
    }
}
