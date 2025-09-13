using Microsoft.AspNetCore.Mvc;
using ruleta.Interfaces;
using ruleta.Models;

namespace ruleta.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;

        public UserController(IUserService userService)
        {
            _userService = userService;
        }

        /// <summary>
        /// Guarda o actualiza el saldo de un usuario
        /// </summary>
        /// <param name="request">Datos del usuario y saldo</param>
        /// <returns>Respuesta con el saldo actualizado</returns>
        [HttpPost("balance")]
        public async Task<ActionResult<UserBalanceResponse>> SaveUserBalance([FromBody] UserBalanceRequest request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var result = await _userService.SaveUserBalanceAsync(request);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error interno del servidor", error = ex.Message });
            }
        }

        /// <summary>
        /// Obtiene el saldo de un usuario por su nombre
        /// </summary>
        /// <param name="userName">Nombre del usuario</param>
        /// <returns>Saldo del usuario</returns>
        [HttpGet("balance/{userName}")]
        public async Task<ActionResult<UserBalanceResponse>> GetUserBalance(string userName)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(userName))
                {
                    return BadRequest(new { message = "El nombre de usuario es requerido" });
                }

                var result = await _userService.GetUserBalanceAsync(userName);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error interno del servidor", error = ex.Message });
            }
        }

        /// <summary>
        /// Verifica si un usuario existe en el sistema
        /// </summary>
        /// <param name="userName">Nombre del usuario</param>
        /// <returns>True si el usuario existe, false en caso contrario</returns>
        [HttpGet("exists/{userName}")]
        public async Task<ActionResult<bool>> UserExists(string userName)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(userName))
                {
                    return BadRequest(new { message = "El nombre de usuario es requerido" });
                }

                var exists = await _userService.UserExistsAsync(userName);
                return Ok(new { exists = exists });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error interno del servidor", error = ex.Message });
            }
        }
    }
}
