# 🧭 Explora Perú — Prototipo Web Desktop (Curso IHC)

Plataforma web enfocada en promover el turismo nacional en el Perú, mejorando la experiencia del viajero **antes, durante y después** de su viaje, sin fricción de registro ni login.

## 🎯 Segmentos Objetivo (SO)
El proyecto inicia en un **Index Madre (`index.html`)** que permite al evaluador seleccionar cualquiera de los 3 segmentos objetivo para observar cómo la interfaz se adapta automáticamente:

1. **SO 1 — Turista Estándar:**
   - Historial de búsquedas recientes en caché (`localStorage`).
   - Información detallada de proveedores verificados (RUC, políticas, punto de encuentro).
   - Desglose transparente de gastos incluidos y adicionales antes de confirmar.
   - Reseñas verificadas post-viaje (*Después*).

2. **SO 2 — Turista con Niños:**
   - Características y restricciones explícitas por edad mínima.
   - Sugerencias priorizadas para familias.
   - **Módulo inteligente de alternativas:** Si el usuario ingresa a una actividad que no admite niños (ej. *Trekking Montaña de 7 Colores*), la plataforma recomienda automáticamente actividades similares en la misma región que sí son aptas para niños.

3. **SO 3 — Turista Adulto Mayor / Discapacidad:**
   - **Modo Accesible (`A+`) automático:** Oculta el botón `Perfil` del Navbar para evitar confusiones, escala la tipografía (+25%), aumenta el contraste y amplía las áreas clicables (Ley de Fitts).
   - **Boceto conceptual de Asistente de Voz con IA + MCP:** Interfaz interactiva que simula la búsqueda y compra guiada por voz conectada a operadores vía *Model Context Protocol (MCP)*.
   - Sugerencias de actividades de baja dificultad física, rampas y asistencia médica.

## 🗂️ Estructura del Proyecto
```text
explora-peru/
├── index.html          # Index Madre (Selector de SO 1, SO 2 y SO 3)
├── home.html           # Pantalla 1: Hero Buscador + Caché + Grilla 2x2 + Sugerencias
├── catalogo.html       # Pantalla 2: Catálogo con filtros por edad y accesibilidad
├── detalle.html        # Pantalla 3: Detalle, restricciones, alternativas niños y reseñas
├── carrito.html        # Pantalla 4: Carrito transparente y Confirmación ("Durante el viaje")
├── css/
│   └── styles.css      # Paleta Verde Claro (#2E9E5B), Blanco (#FFFFFF) y Naranja (#F97316)
├── js/
│   ├── data.js         # Base de datos de experiencias turísticas en Perú
│   └── app.js          # Lógica adaptativa por segmento, caché, carrito y modal IA/MCP
└── README.md
```

## 🚀 Cómo desplegar en GitHub Pages
1. Crea un repositorio nuevo en GitHub (por ejemplo, `explora-peru-ihc`).
2. Sube todos los archivos que están dentro de la carpeta `explora-peru/` a la raíz de tu repositorio.
3. Ve a **Settings → Pages** en tu repositorio de GitHub.
4. En **Source**, selecciona `Deploy from a branch`, elige la rama `main` y carpeta `/ (root)`, y haz clic en **Save**.
5. En unos segundos tendrás tu enlace público listo para presentar en clase.
