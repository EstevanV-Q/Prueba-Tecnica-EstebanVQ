namespace ruleta.Models
{
    public class UserBalanceResponse
    {
        public string UserName { get; set; } = string.Empty;
        public decimal Balance { get; set; }
        public bool UserExists { get; set; }
        public string Message { get; set; } = string.Empty;
    }
}
