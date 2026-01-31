using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

// --------------------
// Services
// --------------------

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddOpenApi();

// ✅ CORS (React dev origin)
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        policy
            // ⚠️ Bytt til din faktiske dev-origin
            .WithOrigins(
                "http://localhost:3000",
                "http://localhost:5173"
            )
            .AllowAnyHeader()
            .AllowAnyMethod();

        // Hvis du senere bruker cookies (ikke Bearer), skru på:
        // .AllowCredentials();
        //
        // OBS: Ikke kombiner AllowCredentials() med AllowAnyOrigin().
    });
});

// JWT Bearer (Keycloak)
builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        // Authority / Issuer
        options.Authority =
            builder.Configuration["Keycloak:Authority"]
            ?? "http://keycloak:8080/realms/auth";

        options.RequireHttpsMetadata = false; // dev / docker

        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuers = new[]
            {
                "http://localhost:8081/realms/dev",
                "http://localhost:8080/realms/dev"
            },
            ValidateAudience = true,
            ValidAudience = builder.Configuration["Keycloak:Audience"] ?? "account",
            ValidateLifetime = true
        };

        options.Events = new JwtBearerEvents
        {
            OnAuthenticationFailed = context =>
            {
                var logger = context.HttpContext.RequestServices
                    .GetRequiredService<ILoggerFactory>()
                    .CreateLogger("JwtAuth");

                logger.LogError(context.Exception, "JWT authentication failed");
                return Task.CompletedTask;
            },
            OnChallenge = context =>
            {
                var logger = context.HttpContext.RequestServices
                    .GetRequiredService<ILoggerFactory>()
                    .CreateLogger("JwtAuth");

                logger.LogWarning(
                    "JWT challenge error: {Error} - {Description}",
                    context.Error,
                    context.ErrorDescription
                );

                return Task.CompletedTask;
            }
        };
    });

builder.Services.AddAuthorization();

var app = builder.Build();

// --------------------
// Pipeline
// --------------------

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

if (!app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}

// ✅ Routing + CORS tidlig (viktig for preflight)
app.UseRouting();

// ✅ CORS MÅ komme før auth
app.UseCors("Frontend");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
