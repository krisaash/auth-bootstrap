using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

[ApiController]
[Route("api/[controller]")]
public class MeController : ControllerBase
{
    [Authorize]
    [HttpGet]
    public IActionResult Get()
    {
        var isAuthenticated = User?.Identity?.IsAuthenticated ?? false;

        return Ok(new
        {
            isAuthenticated,
            preferredUsername = User.FindFirst("preferred_username")?.Value,
            email = User.FindFirst(ClaimTypes.Email)?.Value,
            claims = User.Claims.Select(c => new { type = c.Type, value = c.Value })
        });
    }
}