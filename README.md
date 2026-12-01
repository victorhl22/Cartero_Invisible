A continuación tienes el contenido completo y actualizado para el archivo **`README.md`**, estructurado siguiendo el formato original e incorporando las **11 semanas del proyecto El Cartero Invisible**.

---

### 📮 El Cartero Invisible — Documentación del Proyecto

Este repositorio contiene el desarrollo del proyecto **El Cartero Invisible**, estructurado semanalmente bajo la metáfora de una **Oficina de Correos Virtual**.

* **Semana 1:** «Obrim l'oficina de correus» (Montaje del entorno de desarrollo, primer endpoint GET, estructuras semánticas HTML5 y JavaScript básico).
* **Semana 2:** «Adreces, sobres i un taulell viu» (Manipulación dinámica del DOM, rutas con parámetros path/query en FastAPI y el Modelo de Caja CSS).
* **Semana 3:** «Les cartes cobren vida» (Creación dinámica de elementos en el DOM con `createElement`, peticiones POST con modelos Pydantic y posicionamiento CSS `fixed` y `absolute`).
* **Semana 4:** «La memòria de l'oficina» (Delegación de eventos, persistencia de datos en fichero JSON, endpoints DELETE, tablas CSS y control de versiones con Git).
* **Semana 5:** «El client truca al carter» (Consumo de la API con Fetch API GET, configuración del middleware CORS en FastAPI, variables CSS en `:root` y pseudo-elementos decorativos).
* **Semana 6:** «El cicle de vida complet de les cartes» (Ciclo CRUD completo con peticiones PUT, formularios de edición prellenados, indicadores de carga y maquetación Responsive con Mediaqueries).
* **Semana 7:** «La memòria i la clau de la IA» (Persistencia local con `localStorage` y `sessionStorage`, gestión de variables de entorno `.env` para la API key de Gemini, refactorización de carpetas y CSS Grid flexible).
* **Semana 8:** «El carnet de soci i el gran buzón» (Identificación de usuarios mediante cookies `usuari_id`, endpoints de perfil/login/logout, inspección de logs de Uvicorn y CSS Grid avanzado con `grid-template-areas`).
* **Semana 9:** «Resiliencia y gestión de errores» (Control avanzado de errores HTTP 404, 422 y 500 en cliente y servidor con `HTTPException`, y maquetación del formulario con Flexbox).
* **Semana 10:** «Arquitectura modular» (Refactorización del código JavaScript en módulos ES6 independientes como `api.js`, `dom.js`, `utils.js` y `app.js`, y modularización del backend con `APIRouter`).
* **Semana 11:** «La veu del personatge (Integración con Gemini IA)» (Generación automática de respuestas personalizadas mediante la API de inteligencia artificial de Gemini adaptadas al tono del personaje seleccionado).

---

#### 📁 Estructura del Proyecto

```text
cartero-invisible/
├── backend/                  # Servidor API con Python y FastAPI
│   ├── main.py               # Punto de entrada principal de la aplicación FastAPI
│   ├── db.py                 # Lógica de lectura/escritura y persistencia JSON
│   ├── cartas.json           # Archivo JSON de almacenamiento persistente de cartas
│   ├── .env                  # Variables de entorno secretas (API keys, DEBUG)
│   ├── .env.example          # Plantilla de ejemplo para variables de entorno
│   ├── requirements.txt      # Dependencias de Python (FastAPI, Uvicorn, Pydantic, python-dotenv)
│   └── tests/                # Pruebas unitarias del servidor con pytest y httpx
│       └── test_main.py
├── frontend/                 # Cliente web modular (HTML, CSS, JS)
│   ├── index.html            # Estructura semántica HTML5
│   ├── css/
│   │   └── style.css         # Estilos globales, variables CSS, Flexbox y Grid
│   ├── js/
│   │   ├── app.js            # Punto de entrada de la aplicación e inicialización del DOM
│   │   ├── api.js            # Módulo de peticiones HTTP (Fetch API: GET, POST, PUT, DELETE)
│   │   ├── dom.js            # Módulo de renderizado y manipulación del DOM
│   │   └── utils.js          # Funciones auxiliares (Cookies, LocalStorage, formateo)
│   └── assets/               # Recursos estáticos e imágenes (favicon, iconos)
├── package.json              # Configuración y dependencias de testing JS (Jest, JSDOM)
└── README.md                 # Documentación detallada del proyecto
```

---

### 🟦 Módulo 06 — JavaScript y Cliente (El Sistema Nervioso del Proyecto)

#### **1. Fundamentos de JavaScript**
* **Declaración de Variables:** Uso estricto de `const` para referencias inmutables y `let` para variables reasignables, evitando el uso de `var` debido a problemas de ámbito.
* **Tipos de Datos:** Manejo de datos primitivos (`string`, `number`, `boolean`, `null`, `undefined`) y estructuras complejas (`array` y `object`).
* **Funciones:** Implementación de funciones tradicionales y funciones flecha (*arrow functions*).
* **Atributo `defer` / Módulos:** Enlace correcto de scripts mediante `<script type="module" src="js/app.js"></script>` para garantizar que la carga del DOM finalice antes de ejecutar el código.

#### **2. Manipulación del DOM y Eventos**
* **Selección de Nodos:** Uso de `querySelector` para obtener el primer elemento coincidente y `querySelectorAll` para listas de nodos.
* **Inserción Segura de Contenido:** Uso prioritario de `textContent` para prevenir ataques de inyección de código (XSS), restringiendo `innerHTML` únicamente a estructuras internas controladas.
* **Creación Dinámica de Elementos:** Construcción de tarjetas mediante `document.createElement()`, `appendChild()`, `createTextNode()` y asignación de atributos `data-*`.
* **Delegación de Eventos:** Asociación de un único escuchador de eventos al contenedor padre (`#contenidorCartes`) utilizando `event.target` y `element.closest()` para gestionar la eliminación e interacción con elementos creados dinámicamente.

#### **3. Peticiones Asíncronas y Comunicación HTTP**
* **Fetch API:** Consumo asíncrono de los endpoints de la API mediante `async/await` y bloques `try...catch` para el manejo de errores.
* **Verificación de Respuestas:** Validación del estado HTTP mediante `response.ok` y procesamiento del cuerpo con `await response.json()`.
* **Operaciones CRUD:** Implementación de los cuatro métodos estándar HTTP:
  * **GET:** Carga inicial y refresco del listado de cartas.
  * **POST:** Envío de nuevas cartas con encabezados `'Content-Type': 'application/json'` y cuerpo serializado con `JSON.stringify()`.
  * **PUT:** Actualización completa de cartas existentes mediante formularios de edición prellenados.
  * **DELETE:** Eliminación de recursos por su identificador único (`/cartas/{id}`).

#### **4. Almacenamiento Local y Cookies**
* **LocalStorage:** Persistencia indefinida entre sesiones para preferencias como el tema visual (clar/fosc) y el último personaje seleccionado (`localStorage.setItem`, `localStorage.getItem`).
* **SessionStorage:** Almacenamiento temporal para borradores de cartas en progreso durante la sesión activa de la pestaña (`sessionStorage.setItem`).
* **Cookies:** Gestión del identificador único de usuario (`usuari_id`) mediante `document.cookie`, configurando atributos como `expires` y `path=/`, incluyendo funciones para crear, leer (`getCookie`) y caducar cookies (`esborrarCookie`).

#### **5. Arquitectura Modular**
* Separación de responsabilidades en archivos ES6 (`api.js`, `dom.js`, `utils.js`, `app.js`) utilizando `export` e `import` para facilitar el mantenimiento y las pruebas unitarias.

---

### 🟩 Módulo 07 — FastAPI y Backend (El Cartero Virtual)

#### **1. Configuración del Servidor y Entorno Virtual**
* **FastAPI & Uvicorn:** Construcción de la API RESTful sobre la infraestructura de Uvicorn con recarga automática para desarrollo (`uvicorn main:app --reload`).
* **Entorno Virtual (`.venv`):** Aislamiento de paquetes y dependencias del proyecto.
* **Documentación Automática:** Interfaz interactiva para pruebas disponible en `/docs` (Swagger UI).

#### **2. Rutas, Parámetros y Modelos de Datos**
* **Path Parameters:** Identificación de recursos específicos mediante variables en la ruta (ej. `GET /cartas/{id}`), con validación automática de tipos por parte de FastAPI.
* **Query Parameters:** Filtrado opcional y paginación de resultados (ej. `GET /cartas?limit=10&offset=0&personatge=Einstein`).
* **Pydantic Models:** Validación de esquemas de datos con la clase `Carta(BaseModel)`, asegurando tipos estrictos para los campos requeridos (`remitent`, `destinatari`, `contingut`, `personatge`) e hipervínculos opcionales.

#### **3. Persistencia de Datos y Arquitectura de Ficheros**
* **Almacenamiento JSON:** Lectura y escritura persistente en el fichero `cartas.json` utilizando el módulo `json` (`json.load` y `json.dump`) con codificación UTF-8 (`encoding="utf-8"`, `ensure_ascii=False`).
* **Módulo `db.py`:** Aislamiento de las operaciones de lectura/escritura en disco calculando rutas absolutas basadas en `os.path.dirname(__file__)`.

#### **4. Seguridad, CORS y Variables de Entorno**
* **CORS Middleware:** Permiso explícito para peticiones entre orígenes mediante `CORSMiddleware`, configurando `allow_origins` (ej. `http://127.0.0.1:5500`) y `allow_credentials=True` para el envío de cookies.
* **Variables de Entorno (`.env`):** Protección de secretos y claves de la API mediante `python-dotenv` y `os.getenv()`, manteniendo aisladas del control de versiones (`.gitignore`) variables como `GEMINI_API_KEY` y `SECRET_KEY`.

#### **5. Control de Excepciones y Gestión de Sesiones**
* **Respuestas de Error Standard:** Lanzamiento controlado de excepciones mediante `raise HTTPException(status_code, detail)` para estados HTTP 404 (Not Found), 422 (Unprocessable Entity) y 500 (Internal Server Error).
* **Gestión de Cookies en Servidor:** Emisión y lectura de cookies con `Response.set_cookie()` y `request.cookies.get()`, asociando el identificador `usuari_id` a cada recurso creado.
* **Integración de IA (Gemini API):** Endpoint de respuesta automatizada que utiliza el modelo de lenguaje de Gemini para redactar réplicas manteniendo el tono del personaje asignado a la carta.

---

### 🟪 Módulo 09 — HTML5 y CSS3 (La Fachada de la Oficina)

#### **1. HTML Semántico y Estructura**
* Uso de etiquetas semánticas descriptivas (`<header>`, `<main>`, `<section>`, `<article>`, `<table>`, `<footer>`) para mejorar la accesibilidad y el posicionamiento.

#### **2. Modelo de Caja y Unidades de Medida**
* **Modelo de Caja (Box Model):** Ajuste global con `* { box-sizing: border-box; }` para asegurar que el padding y el border se incluyan dentro del ancho total de cada elemento.
* **Espaciado y Bordes:** Aplicación de `margin`, `padding`, `border-radius` y `box-shadow` en las tarjetas de cartas (`.carta`).
* **Unidades Relativas:** Empleo de `rem` para espaciados e tipografía accesible, `px` para detalles finos de bordes y `%` / `fr` para anchos fluidos.

#### **3. Posicionamiento CSS**
* Control de flujo visual mediante `static`, `relative`, `absolute`, `fixed` y `z-index`.
* Fijación del elemento buzón (`#buzon`) en la esquina inferior mediante `position: fixed` y `z-index: 1000` para garantizar que permanezca visible sobre cualquier elemento de la interfaz.

#### **4. Diseño Adaptativo (Responsive Design)**
* **Meta Viewport:** Inclusión de `<meta name="viewport" content="width=device-width, initial-scale=1.0">` en el `<head>`.
* **Mediaqueries & Mobile-First:** Definición de puntos de ruptura (*breakpoints*) para ajustar la maquetación a dispositivos móviles (`< 768px`), tabletas (`769px - 1024px`) y ordenadores de escritorio (`> 1025px`).

#### **5. Variables CSS y Pseudo-elementos**
* **Variables CSS Globales:** Declaración de la paleta corporativa de colores en el selector `:root` (ej. `--color-principal`, `--color-fons`) para facilitar el mantenimiento y la implementación del modo oscuro.
* **Pseudo-elementos:** Adición de elementos decorativos en la interfaz sin modificar el marcado HTML mediante `::before` (sobres `✉️`) y `::after` (sellos `📮`) utilizando la propiedad `content`.

#### **6. Layouts Flexbox y CSS Grid**
* **Flexbox:** Estructuración vertical fluida en el formulario principal (`#formCarta`) y alineación interna de elementos con `display: flex`, `flex-direction: column` y `gap`.
* **CSS Grid Flexible:** Maquetación automática de la galería de cartas mediante `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))` y `gap: 20px`.
* **CSS Grid Avanzado:** Maquetación del buzón mediante áreas nombradas semánticas con `grid-template-areas` y asignaciones con `grid-area`.

---

*(Si deseas generar un informe redactado en PDF/Markdown o crear cualquier otro tipo de resumen estructurado en la plataforma, indícamelo y lo prepararé).*
