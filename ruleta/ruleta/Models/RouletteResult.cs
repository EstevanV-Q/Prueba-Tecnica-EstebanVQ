namespace ruleta.Models
{
    public class RouletteResult
    {
        public int Number { get; set; }
        public string Color { get; set; } = string.Empty;
        public bool IsEven { get; set; }
        public bool IsOdd { get; set; }
    }
}
