using Microsoft.AspNetCore.Mvc;
using ruleta.Interfaces;
using ruleta.Models;

namespace ruleta.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RouletteController : ControllerBase
    {
        private readonly IRouletteService _rouletteService;

        public RouletteController(IRouletteService rouletteService)
        {
            _rouletteService = rouletteService;
        }

        /// <summary>
        /// Genera un número aleatorio entre 0 y 36 con su color correspondiente
        /// </summary>
        /// <returns>Resultado de la ruleta con número, color y paridad</returns>
        [HttpGet("spin")]
        public async Task<ActionResult<RouletteResult>> SpinRoulette()
        {
            try
            {
                var result = await _rouletteService.SpinRouletteAsync();
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error interno del servidor", error = ex.Message });
            }
        }

        /// <summary>
        /// Procesa una apuesta del usuario
        /// </summary>
        /// <param name="betRequest">Datos de la apuesta</param>
        /// <returns>Resultado de la apuesta con premio y nuevo saldo</returns>
        [HttpPost("bet")]
        public async Task<ActionResult<BetResult>> ProcessBet([FromBody] BetRequest betRequest)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var result = await _rouletteService.ProcessBetAsync(betRequest);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error interno del servidor", error = ex.Message });
            }
        }
    }
}
