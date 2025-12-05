# Tour Virtual 360° - COTECMAR

## 🎯 Descripción

Aplicación de tour virtual 360° con diseño minimalista y moderno desarrollada para COTECMAR. La aplicación permite explorar diferentes espacios navales mediante imágenes panorámicas interactivas con hotspots informativos y de navegación.

## ✨ Mejoras Visuales Implementadas

### 🎨 Sistema de Diseño Minimalista

- **Variables CSS personalizadas** para consistencia visual
- **Paleta de colores moderna** con azules y grises neutros
- **Tipografía Inter** para una apariencia profesional y limpia
- **Espaciado sistemático** basado en variables CSS

### 🔄 Hotspots Rediseñados

- **Diseño circular minimalista** con punto central
- **Animaciones suaves** de hover y activación
- **Previews de imagen mejoradas** con bordes redondeados
- **Labels informativos** con mejor legibilidad
- **Efectos de pulso sutiles** para indicar interactividad

### 🪟 Modal Mejorado

- **Glassmorphism sutil** con backdrop blur
- **Animaciones de entrada/salida** fluidas
- **Botón de cerrar rediseñado** con mejor accesibilidad
- **Responsive design** optimizado para móviles
- **Tipografía jerarquizada** para mejor lectura

### 🗺️ MiniMapa Actualizado

- **Bordes redondeados** y sombras modernas
- **Hotspots miniaturizados** con mejor visibilidad
- **Botones de navegación** con estilo unificado
- **Animaciones de transición** mejoradas
- **Mejor contraste** para facilitar la navegación

### 📱 Pantalla de Rotación Simplificada

- **Diseño minimalista** sin elementos distractores
- **Gradiente sutil** como fondo
- **Ícono de rotación simplificado** con animación continua
- **Glassmorphism ligero** para el contenedor
- **Tipografía clara** y moderna

## 🚀 Características Técnicas

- **React 19.1.0** con componentes funcionales
- **Pannellum** para renderizado 360°
- **CSS Variables** para theming consistente
- **Animaciones CSS** optimizadas para rendimiento
- **Responsive Design** Mobile-First
- **Accesibilidad mejorada** con mejores contrastes

## 🛠️ Instalación y Uso

### Requisitos Previos

- Node.js (versión 14 o superior)
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone [url-del-repositorio]

# Navegar al directorio
cd 360-main

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

La aplicación se ejecutará en `http://localhost:3000` (o puerto alternativo si está ocupado).

### Scripts Disponibles

- `npm start` - Ejecuta la aplicación en modo desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm test` - Ejecuta las pruebas
- `npm run eject` - Expone la configuración de Webpack (irreversible)

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── scena.js              # Componente principal del visor 360°
│   ├── CustomHotspot.js      # Hotspots personalizados
│   ├── HotspotModal.js       # Modal para información
│   ├── MiniMap.js            # Minimapa de navegación
│   └── RotateWarning.js      # Advertencia de rotación
├── helpers/
│   ├── dataScene.js          # Datos de las escenas
│   └── hotspotContent.js     # Contenido de los hotspots
├── styles/
│   ├── index.css             # Estilos principales y variables
│   └── MiniMap.css           # Estilos del minimapa
└── images/                   # Imágenes panorámicas y recursos
```

## 🎨 Variables CSS Principales

```css
:root {
  --primary-color: #2563eb; /* Azul principal */
  --secondary-color: #64748b; /* Gris secundario */
  --accent-color: #06b6d4; /* Azul acento */
  --background-color: #ffffff; /* Fondo principal */
  --text-primary: #0f172a; /* Texto principal */
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --radius-md: 8px; /* Radio de bordes */
  --transition-normal: 250ms ease; /* Transiciones */
}
```

## 🌐 Navegación

- **Arrastrar**: Rotar la vista 360°
- **Hotspots azules**: Información adicional
- **Hotspots cian**: Navegación entre escenas
- **Minimapa**: Navegación rápida (botón en esquina inferior derecha)
- **Pantalla completa**: Disponible en dispositivos móviles

## 📱 Responsive Design

- **Desktop**: Experiencia completa con todos los controles
- **Tablet**: Interfaz adaptada con controles optimizados
- **Móvil**: Botón de pantalla completa y advertencia de rotación

## 🎯 Mejores Prácticas Implementadas

- **Performance**: Animaciones optimizadas con CSS
- **Accesibilidad**: Contrastes adecuados y navegación por teclado
- **UX**: Feedback visual inmediato en interacciones
- **Mantenibilidad**: Variables CSS y estructura modular
- **Compatibilidad**: Fallbacks para navegadores older

## 🤝 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es propiedad de COTECMAR - Corporación de Ciencia y Tecnología para el Desarrollo de la Industria Naval, Marítima y Fluvial.

---

**COTECMAR** - _Innovación Naval Colombiana_
