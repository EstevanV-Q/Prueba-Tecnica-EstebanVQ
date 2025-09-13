namespace ruleta.Models
{
    public class BetResult
    {
        public bool Won { get; set; }
        public decimal PrizeAmount { get; set; }
        public decimal NewBalance { get; set; }
        public RouletteResult RouletteResult { get; set; } = new RouletteResult();
        public string Message { get; set; } = string.Empty;
    }
}
