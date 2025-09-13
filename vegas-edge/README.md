# Vegas Edge - Ruleta Casino

Una aplicación de ruleta premium desarrollada con Vue.js 3, TypeScript y Tailwind CSS, conectada a un backend .NET Core.

## 🎯 Características

- **Interfaz Premium**: Diseño elegante con tema oscuro y colores dorados
- **Ruleta Animada**: Rueda de ruleta con animaciones suaves
- **Sistema de Apuestas**: 3 tipos de apuestas (color, color+paridad, número específico)
- **Gestión de Usuarios**: Crear y cargar partidas guardadas
- **Internacionalización**: Soporte para inglés y español
- **Backend Integrado**: Conectado a API .NET Core
- **Responsive**: Diseño adaptativo para todos los dispositivos

## 🚀 Tecnologías

- **Frontend**: Vue.js 3 + TypeScript + Vite
- **Estado**: Pinia
- **Estilos**: Tailwind CSS
- **Iconos**: Lucide Vue Next
- **Internacionalización**: Vue I18n
- **Backend**: .NET Core 8 + Entity Framework + SQL Server

## 📦 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd vegas-edge
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar el backend**
   - Asegúrate de que el backend .NET esté ejecutándose en `https://localhost:5122`
   - O actualiza la URL en `src/lib/api.ts`

4. **Ejecutar la aplicación**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   - Visita `http://localhost:5173`

## 🎮 Cómo Jugar

1. **Iniciar Juego**
   - Ingresa tu nombre y saldo inicial (mínimo $100)
   - O carga una partida guardada

2. **Realizar Apuestas**
   - Selecciona el tipo de apuesta
   - Elige el color y/o número
   - Ingresa el monto a apostar
   - Presiona "Girar Ruleta"

3. **Tipos de Apuestas**
   - **Color**: Gana 50% del monto apostado
   - **Color + Paridad**: Gana 100% del monto apostado
   - **Número Específico**: Gana 300% del monto apostado

## 🎨 Paleta de Colores

- **Fondo**: Gris oscuro (#222222)
- **Primario**: Rojo escarlata (#800000)
- **Acento**: Dorado metálico (#D4AF37)
- **Texto**: Blanco y grises claros

## 🌐 Internacionalización

La aplicación soporta múltiples idiomas:
- Inglés (en)
- Español (es)

Cambia el idioma usando el selector en la interfaz.

## 🔧 Configuración del Backend

Asegúrate de que tu backend .NET esté configurado con:

- **CORS** habilitado para `http://localhost:5173`
- **Swagger** disponible en `https://localhost:5122/swagger`
- **Base de datos** SQL Server configurada

## 📁 Estructura del Proyecto

```
src/
├── components/
│   └── game/
│       ├── PlayerSetup.vue      # Configuración inicial
│       ├── GameInterface.vue    # Interfaz principal
│       ├── RouletteWheel.vue    # Rueda de ruleta
│       ├── RouletteBoard.vue    # Tablero de números
│       ├── BettingControls.vue  # Controles de apuestas
│       └── GameHistory.vue      # Historial de juegos
├── lib/
│   ├── roulette.ts             # Lógica del juego
│   ├── i18n.ts                 # Configuración i18n
│   └── api.ts                  # Cliente API
├── stores/
│   └── game.ts                 # Store de Pinia
└── assets/
    └── main.css                # Estilos globales
```

## 🚀 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run preview` - Vista previa de producción

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🎯 Roadmap

- [ ] Modo multijugador
- [ ] Estadísticas avanzadas
- [ ] Sonidos y efectos
- [ ] Modo torneo
- [ ] Integración con pagos

---

**¡Disfruta jugando en Vegas Edge! 🎰**