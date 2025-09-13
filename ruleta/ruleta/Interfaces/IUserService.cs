using ruleta.Models;

namespace ruleta.Interfaces
{
    public interface IUserService
    {
        Task<UserBalanceResponse> SaveUserBalanceAsync(UserBalanceRequest request);
        Task<UserBalanceResponse> GetUserBalanceAsync(string userName);
        Task<bool> UserExistsAsync(string userName);
        Task<decimal> GetUserBalanceAmountAsync(string userName);
        Task UpdateUserBalanceAsync(string userName, decimal newBalance);
    }
}
