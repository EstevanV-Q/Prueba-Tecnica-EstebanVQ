using ruleta.Models;

namespace ruleta.Interfaces
{
    public interface IRouletteService
    {
        Task<RouletteResult> SpinRouletteAsync();
        Task<BetResult> ProcessBetAsync(BetRequest betRequest);
    }
}
