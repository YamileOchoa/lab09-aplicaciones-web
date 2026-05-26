# 🚀 GLAB-S09 — Introducción a Next.js

### Desarrollo de Aplicaciones Web Avanzado | C24 Sección C-D

**Alumno:** Yamile Ochoa Marin

---

## 📋 Descripción

Laboratorio práctico de introducción a **Next.js** enfocado en comprender la diferencia entre los modelos de renderizado **CSR (Client-Side Rendering)** y **SSR (Server-Side Rendering)**, culminando en una aplicación integradora que combina ambas estrategias.

---

## ⚙️ Requisitos previos

- [Node.js](https://nodejs.org/) v18.18 o superior
- npm

Verificar versión de Node:

```bash
node -v
```

---

## 🛠️ Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/YamileOchoa/lab09-aplicaciones-web.git

# 2. Entrar al proyecto
cd my-first-project

# 3. Instalar dependencias
npm install

# 4. Iniciar en modo desarrollo
npm run dev
```

Abrir en el navegador: [http://localhost:3000](http://localhost:3000)

---

## 📁 Estructura del proyecto

```
lab09-aplicaciones-web/
├── src/
│   └── app/
│       ├── page.tsx                        # 🏠 Página principal (navegación)
│       ├── layout.tsx                      # Layout raíz
│       ├── globals.css                     # Estilos globales (Tailwind)
│       │
│       ├── pokemon-csr/
│       │   └── page.tsx                    # 🎮 Ejercicio 1.1 — Pokémon CSR
│       │
│       ├── pokemon-ssr/
│       │   └── page.tsx                    # ⚡ Ejercicio 1.1 — Pokémon SSR
│       │
│       ├── weather/
│       │   ├── page.tsx                    # ☁️ Ejercicio 2.1 — Dashboard Clima (SSR)
│       │   └── ClientWeatherWidget.tsx     # Widget interactivo de clima (CSR)
│       │
│       └── movies/
│           ├── page.tsx                    # 🎬 Tarea — Galería de Películas (SSR)
│           └── MovieSearch.tsx             # Buscador + Modal de detalles (CSR)
│
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🗺️ Páginas disponibles

| Ruta           | Descripción                                       | Renderizado |
| -------------- | ------------------------------------------------- | ----------- |
| `/`            | Menú de navegación principal                      | —           |
| `/pokemon-csr` | Pokémon aleatorio con spinner de carga            | CSR         |
| `/pokemon-ssr` | Pokémon aleatorio listo desde el servidor         | SSR         |
| `/weather`     | Dashboard del clima Lima + ciudades del mundo     | Híbrido     |
| `/movies`      | Galería de películas populares + buscador + modal | Híbrido     |

---

## 🧩 Ejercicios desarrollados

### Ejercicio 1.1 — PokeApp: CSR vs SSR

Dos páginas visualmente idénticas que muestran un Pokémon aleatorio usando estrategias distintas:

- **CSR** (`/pokemon-csr`): El componente usa `useState` + `useEffect` para hacer el fetch desde el navegador. La página llega vacía y el contenido aparece después.
- **SSR** (`/pokemon-ssr`): Función `async` en el servidor obtiene el dato antes de enviar el HTML. El contenido ya viene renderizado.

### Ejercicio 2.1 — Dashboard Híbrido de Clima

Dashboard que combina ambos modelos:

- **Lima (SSR)**: Temperatura obtenida en el servidor al momento del request. SEO-friendly, sin peticiones visibles en el navegador.
- **Ciudades del mundo (CSR)**: Widget interactivo con selector de ciudades. Cada cambio genera una nueva petición al cliente desde `open-meteo.com`.

### Tarea Integradora — Galería de Películas y Series

Aplicación completa usando la [OMDb API](https://www.omdbapi.com):

- **Películas populares (SSR)**: Lista de películas renderizada en el servidor. Llega lista en el HTML para mejor SEO.
- **Buscador (CSR)**: Input con debounce de 500ms. Resultados en tiempo real sin recargar la página usando `useState` + `useEffect`.
- **Modal de detalles (CSR)**: Al hacer clic en una película se abre un modal con información completa (director, actores, rating IMDb, premios, etc.) obtenida on-demand desde el cliente.

---

## 🔑 API Keys utilizadas

| API                                  | Key        | Límite             |
| ------------------------------------ | ---------- | ------------------ |
| [OMDb API](https://www.omdbapi.com)  | `f1def80d` | 1,000 requests/día |
| [Open-Meteo](https://open-meteo.com) | Sin key    | Gratuita           |
| [PokeAPI](https://pokeapi.co)        | Sin key    | Gratuita           |

> Si la key de OMDb se agota, genera una gratuita en [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx) y reemplázala en `app/movies/page.tsx` y `app/movies/MovieSearch.tsx`.

---

## 📦 Dependencias principales

| Paquete       | Versión | Uso                 |
| ------------- | ------- | ------------------- |
| `next`        | 15.1.0  | Framework principal |
| `react`       | 19.0.0  | UI                  |
| `axios`       | ^1.7.9  | Peticiones HTTP     |
| `tailwindcss` | ^3.4.1  | Estilos             |
| `typescript`  | ^5      | Tipado estático     |

---

## 📝 Conclusiones

1. **CSR y SSR no son opuestos, son complementarios.** A lo largo del laboratorio se comprobó que la decisión entre uno y otro depende del tipo de contenido: si el dato es estático o importante para SEO se prefiere SSR, mientras que si requiere interacción del usuario en tiempo real, CSR es la elección natural. Next.js facilita combinar ambos en una misma aplicación sin fricción.

2. **El SSR mejora notablemente la experiencia de carga inicial.** Al comparar las páginas de Pokémon, se observó en el Network tab que con SSR el contenido ya llega renderizado en el primer HTML, eliminando el parpadeo o spinner que sí aparece con CSR. Esto impacta directamente en la percepción de velocidad del usuario.

3. **Los hooks `useState` y `useEffect` son el núcleo del CSR en React.** Sin ellos no sería posible gestionar el estado de carga, los resultados de búsqueda ni la apertura del modal. Entender cuándo se ejecuta `useEffect` (solo en el cliente, después del render) fue clave para comprender por qué CSR no puede usarse en Server Components de Next.js.

4. **El `'use client'` directive es una decisión de arquitectura, no solo sintaxis.** Agregarla a un componente lo saca del árbol de Server Components y lo lleva al bundle del cliente, aumentando el JavaScript enviado al navegador. Por eso se aplicó solo donde era necesaria la interactividad (buscador, widget de clima, modal), manteniendo el resto como Server Components livianos.

5. **Trabajar con APIs reales expone problemas que el código perfecto no anticipa.** Los posters faltantes en OMDb, los límites de requests diarios y los errores de CORS enseñaron que una aplicación robusta necesita manejo de errores, fallbacks visuales y validación de respuestas — no solo el happy path. Estas situaciones son parte normal del desarrollo con servicios externos.

---

## 👨‍💻 Autor

**Yamile Ochoa Marin**
Desarrollo de Aplicaciones Web Avanzado — 2026-1
