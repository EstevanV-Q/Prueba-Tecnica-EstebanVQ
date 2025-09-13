# API de Juego de Ruleta - Documentación

## Descripción
API REST para el juego de ruleta desarrollada con ASP.NET Core 8, Entity Framework y SQL Server.

## Endpoints Disponibles

### 1. Ruleta Controller (`/api/roulette`)

#### GET `/api/roulette/spin`
Genera un número aleatorio entre 0 y 36 con su color correspondiente.

**Respuesta:**
```json
{
  "number": 15,
  "color": "negro",
  "isEven": false,
  "isOdd": true
}
```

#### POST `/api/roulette/bet`
Procesa una apuesta del usuario.

**Request Body:**
```json
{
  "userName": "Juan",
  "betAmount": 100.00,
  "betType": 1,
  "color": "rojo",
  "number": 15
}
```

**Tipos de Apuesta:**
- `1` - Color (rojo/negro): Gana la mitad del monto apostado
- `2` - Color y Paridad: Gana el monto apostado
- `3` - Número y Color específicos: Gana el triple del monto apostado

**Respuesta:**
```json
{
  "won": true,
  "prizeAmount": 50.00,
  "newBalance": 150.00,
  "rouletteResult": {
    "number": 15,
    "color": "negro",
    "isEven": false,
    "isOdd": true
  },
  "message": "¡Ganaste! Premio: $50.00"
}
```

### 2. Usuario Controller (`/api/user`)

#### POST `/api/user/balance`
Guarda o actualiza el saldo de un usuario.

**Request Body:**
```json
{
  "userName": "Juan",
  "balance": 1000.00
}
```

**Respuesta:**
```json
{
  "userName": "Juan",
  "balance": 1000.00,
  "userExists": false,
  "message": "Usuario creado con saldo inicial: $1000.00"
}
```

#### GET `/api/user/balance/{userName}`
Obtiene el saldo de un usuario.

**Respuesta:**
```json
{
  "userName": "Juan",
  "balance": 1000.00,
  "userExists": true,
  "message": "Saldo actual: $1000.00"
}
```

#### GET `/api/user/exists/{userName}`
Verifica si un usuario existe en el sistema.

**Respuesta:**
```json
{
  "exists": true
}
```

## Configuración de Base de Datos

La API utiliza SQL Server LocalDB con Entity Framework Core. La cadena de conexión está configurada en `appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=RouletteDb;Trusted_Connection=true;MultipleActiveResultSets=true"
  }
}
```

## CORS

La API está configurada para aceptar peticiones desde:
- `http://localhost:3000`
- `http://localhost:8080`
- `http://localhost:5173`

## Swagger

La documentación interactiva de la API está disponible en:
- `https://localhost:5122/swagger` (HTTPS)
- `http://localhost:5000/swagger` (HTTP)

## Reglas del Juego

1. **Apuesta por Color**: Si aciertas el color (rojo/negro), ganas la mitad del monto apostado.
2. **Apuesta por Color y Paridad**: Si aciertas el color y la paridad, ganas el monto apostado.
3. **Apuesta por Número y Color Específicos**: Si aciertas ambos, ganas el triple del monto apostado.
4. **Si pierdes**: Pierdes todo el monto apostado.

## Colores de la Ruleta

- **Rojo**: 1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36
- **Negro**: 2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35
- **Verde**: 0
