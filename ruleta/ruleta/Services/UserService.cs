using Microsoft.EntityFrameworkCore;
using ruleta.Data;
using ruleta.Interfaces;
using ruleta.Models;

namespace ruleta.Services
{
    public class UserService : IUserService
    {
        private readonly RouletteDbContext _context;

        public UserService(RouletteDbContext context)
        {
            _context = context;
        }

        public async Task<UserBalanceResponse> SaveUserBalanceAsync(UserBalanceRequest request)
        {
            try
            {
                // Buscar usuario existente (case-insensitive)
                var existingUser = await _context.Users
                    .FirstOrDefaultAsync(u => u.Name.ToLower() == request.UserName.ToLower());

                if (existingUser != null)
                {
                    // Si el usuario existe, sumar o restar al saldo existente
                    existingUser.Balance += request.Balance;
                    existingUser.UpdatedAt = DateTime.UtcNow;
                    
                    _context.Users.Update(existingUser);
                    await _context.SaveChangesAsync();

                    return new UserBalanceResponse
                    {
                        UserName = existingUser.Name,
                        Balance = existingUser.Balance,
                        UserExists = true,
                        Message = $"Saldo actualizado. Nuevo saldo: ${existingUser.Balance:F2}"
                    };
                }
                else
                {
                    // Crear nuevo usuario
                    var newUser = new User
                    {
                        Name = request.UserName,
                        Balance = request.Balance,
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    };

                    _context.Users.Add(newUser);
                    await _context.SaveChangesAsync();

                    return new UserBalanceResponse
                    {
                        UserName = newUser.Name,
                        Balance = newUser.Balance,
                        UserExists = false,
                        Message = $"Usuario creado con saldo inicial: ${newUser.Balance:F2}"
                    };
                }
            }
            catch (Exception ex)
            {
                return new UserBalanceResponse
                {
                    UserName = request.UserName,
                    Balance = 0,
                    UserExists = false,
                    Message = $"Error al guardar el saldo: {ex.Message}"
                };
            }
        }

        public async Task<UserBalanceResponse> GetUserBalanceAsync(string userName)
        {
            try
            {
                var user = await _context.Users
                    .FirstOrDefaultAsync(u => u.Name.ToLower() == userName.ToLower());

                if (user != null)
                {
                    return new UserBalanceResponse
                    {
                        UserName = user.Name,
                        Balance = user.Balance,
                        UserExists = true,
                        Message = $"Saldo actual: ${user.Balance:F2}"
                    };
                }
                else
                {
                    return new UserBalanceResponse
                    {
                        UserName = userName,
                        Balance = 0,
                        UserExists = false,
                        Message = "Usuario no encontrado"
                    };
                }
            }
            catch (Exception ex)
            {
                return new UserBalanceResponse
                {
                    UserName = userName,
                    Balance = 0,
                    UserExists = false,
                    Message = $"Error al obtener el saldo: {ex.Message}"
                };
            }
        }

        public async Task<bool> UserExistsAsync(string userName)
        {
            return await _context.Users
                .AnyAsync(u => u.Name.ToLower() == userName.ToLower());
        }

        public async Task<decimal> GetUserBalanceAmountAsync(string userName)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Name.ToLower() == userName.ToLower());

            return user?.Balance ?? 0;
        }

        public async Task UpdateUserBalanceAsync(string userName, decimal newBalance)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Name.ToLower() == userName.ToLower());

            if (user != null)
            {
                user.Balance = newBalance;
                user.UpdatedAt = DateTime.UtcNow;
                
                _context.Users.Update(user);
                await _context.SaveChangesAsync();
            }
        }
    }
}
