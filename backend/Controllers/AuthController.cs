using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using BCrypt.Net;
using DjPerformer.Data;
using DjPerformer.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace DjPerformer.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly DatabaseService _db;
    private readonly IConfiguration _config;

    public AuthController(DatabaseService db, IConfiguration config)
    {
        _db = db;
        _config = config;
    }

    public record RegisterRequest(string Email, string Password, string DisplayName);
    public record LoginRequest(string Email, string Password);

    [HttpPost("register")]
    public IActionResult Register([FromBody] RegisterRequest body)
    {
        if (string.IsNullOrWhiteSpace(body.Email) || string.IsNullOrWhiteSpace(body.Password))
            return BadRequest(new { error = "Email and password are required." });

        var existing = _db.GetUserByEmail(body.Email);
        if (existing != null)
            return Conflict(new { error = "A user with this email already exists." });

        var hash = BCrypt.Net.BCrypt.HashPassword(body.Password);
        var role = _db.HasAnyUsers() ? "user" : "admin";
        var id = _db.CreateUser(body.Email, hash, body.DisplayName ?? body.Email, role);
        var user = _db.GetUserByEmail(body.Email)!;

        var token = GenerateToken(user);
        return Ok(new
        {
            id,
            email = user.Email,
            displayName = user.DisplayName,
            role = user.Role,
            token
        });
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest body)
    {
        if (string.IsNullOrWhiteSpace(body.Email) || string.IsNullOrWhiteSpace(body.Password))
            return BadRequest(new { error = "Email and password are required." });

        var user = _db.GetUserByEmail(body.Email);
        if (user == null || !BCrypt.Net.BCrypt.Verify(body.Password, user.PasswordHash))
            return Unauthorized(new { error = "Invalid email or password." });

        var token = GenerateToken(user);
        return Ok(new
        {
            id = user.Id,
            email = user.Email,
            displayName = user.DisplayName,
            role = user.Role,
            token
        });
    }

    [Authorize]
    [HttpGet("me")]
    public IActionResult Me()
    {
        var email = User.FindFirstValue(ClaimTypes.Email);
        if (email == null) return Unauthorized();
        var user = _db.GetUserByEmail(email);
        if (user == null) return Unauthorized();
        return Ok(new
        {
            id = user.Id,
            email = user.Email,
            displayName = user.DisplayName,
            role = user.Role
        });
    }

    private string GenerateToken(User user)
    {
        var key = _config["Jwt:Key"] ?? "SuperSecretKronosKeyForDevOnly123!";
        var creds = new SigningCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key)),
            SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Name, user.DisplayName),
            new Claim(ClaimTypes.Role, user.Role)
        };

        var token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.UtcNow.AddDays(7),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}

