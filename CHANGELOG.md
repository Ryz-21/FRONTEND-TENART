# Changelog

Todos los cambios relevantes de `WEB-SAAS-LANDING` se documentan en este archivo.

## [0.1.0] - 2026-12-07

### Añadido

- Landing comercial independiente para el SaaS ecommerce multi-tenant.
- Arquitectura React + TypeScript + Vite.
- Componentes separados para:
  - Navbar.
  - Hero y preview de tenant.
  - Capítulos de producto.
  - Pagos.
  - Mockup de Yape.
  - Footer y contacto.
- Sistema i18n con español, inglés y ruso.
- `ThemeContext` para controlar:
  - Idioma.
  - Tema visual.
  - Transiciones entre idiomas.
  - Cambio de identidad de marca.
- Tres identidades visuales:
  - Streetwear.
  - Luxury.
  - Minimal.
- Selector interactivo de personalización de tenant.
- Mockup de tienda configurable.
- Mockup de teléfono para recepción de pagos con Yape.
- Métodos de pago Visa, Yape y PayPal según idioma.
- Favicon personalizado de la llamita con poncho.
- Política de embedding restringida a `https://leovaldiviasuasnabar.dev`.
- Navbar fijo y responsive.
- Home visible como texto en la navegación.
- Estado activo de navegación según la sección visible.
- Animaciones fade entre idiomas.
- Animaciones de entrada al hacer scroll.
- Animaciones hover en enlaces y titulares.
- Soporte para `prefers-reduced-motion`.
- Fallback de animaciones para equipos con menor rendimiento.

### Diseño

- Dirección visual editorial fashion-tech.
- Tipografía serif expresiva combinada con sans-serif y mono.
- Retícula asimétrica.
- Paletas por idioma:
  - Español: morado.
  - Inglés: rojo.
  - Ruso: azul.
- Bordes redondeados para español e inglés.
- Bordes rectos para ruso.
- Yape visible únicamente en español.
- Llama con poncho como identidad de la sección de personalización.

### Verificación

```text
npm run build ✅
```
