# El Fogón de Don Nino — landing page

Landing de una parrilla de barrio en Mataderos, CABA. El contexto de producto, el
tono y las restricciones de contenido están en [CLAUDE.md](./CLAUDE.md), que es la
fuente de verdad; este archivo cubre solamente cómo correr y publicar el proyecto.

**Stack**: Astro 5 · Tailwind CSS v4 (`@tailwindcss/vite`) · daisyUI v5 con tema
propio por CSS · Node 24.x.

```bash
npm install
npm run deps:rebuild   # necesario: .npmrc trae ignore-scripts=true
npm run dev
npm run check          # astro check — debe dar 0 errores
npm run build
```

## Es una demo

Nada de acá es del restaurante real. Tres flags lo hacen explícito, y el build de
producción imprime una advertencia si alguno sigue encendido.

| Qué | Dónde | Estado |
|---|---|---|
| Fotos de terceros | `DEMO_MEDIA` en `src/config/media.ts` | `true` |
| Precios de referencia | `PRICES_ARE_DEMO` en `src/config/menu.ts` | `true` |
| CTA de WhatsApp | `WHATSAPP_NUMBER` en `src/config/site.ts` | `null` |

### Antes de publicar

1. **Fotos** — reemplazar `public/demo/` por fotos propias de la casa y poner
   `DEMO_MEDIA = false`. Las actuales son de Wikimedia Commons, con autor y licencia
   en [public/demo/CREDITS.md](./public/demo/CREDITS.md). Ninguna es un plato de esta
   cocina y los `alt` no dicen que lo sean. Son dos juegos: los originales en
   `public/demo/` (hero y presentación) y las miniaturas de 400px en
   `public/demo/menu/` que usa la carta.
2. **Precios** — cargar la carta real en `src/config/menu.ts` y actualizar
   `PRICES_UPDATED_AT`. Los valores actuales se derivaron de una referencia fechada
   (ver el encabezado de ese archivo), no se inventaron, pero no son la carta.
3. **WhatsApp** — poner el número real en `WHATSAPP_NUMBER`. El CTA pasa solo de
   `whatsapp.com` a un `wa.me` con mensaje precargado; no hay componentes que tocar.
4. **Instagram** — reemplazar `instagramUrl` por la cuenta real.
5. **Teléfono** — reemplazar `phone.display` y borrar `phone.note`. Recién ahí tiene
   sentido convertirlo en un link `tel:`.
6. **Dominio** — `site` en `astro.config.mjs`, y sacar el `X-Robots-Tag: noindex`
   de `vercel.json`.

## Decisiones que no conviene deshacer sin leer primero

- **La dirección está verificada contra OpenStreetMap.** `Av. Juan Bautista Alberdi
  6000, esquina Oliden` resuelve a Mataderos, Comuna 9, y no hay ninguna parrilla
  mapeada ahí. Un candidato anterior (`Emilio Castro × Lisandro de la Torre`) cae en
  Liniers. El mapa se ancla a coordenadas, no a un texto de búsqueda: una query la
  resuelve Google en el momento y puede caer en otro lado.
- **Los colores del tema salen de contraste medido, no de gusto.** El rojo profundo
  `#9E2A2B` nunca es texto (da 2.50:1 sobre carbón); vive solo como fondo con crema
  encima. El texto de acento es naranja `#F08A24`, no brasa `#E2571E` — sobre la foto
  del hero la brasa cae a 3.24:1. Está documentado en `src/styles/global.css`.
- **`FeaturedStrip.astro` no es el `ProjectCarousel.astro` del proyecto hermano.**
  Muestra varios ítems a la vez con scroll-snap, en vez de un slide grande con
  flechas y dots. La última card queda cortada en el borde a propósito: ese recorte
  es el que empuja el scroll hacia la carta, y se mantiene en los 6 anchos medidos.
- **El indicador de "abierto ahora" se calcula en el cliente** con la zona horaria
  `America/Argentina/Buenos_Aires`. En build time correría en UTC, en el servidor del
  host, y estaría mal casi siempre.
- **El override de `vite` en `package.json` es necesario.** Sin él conviven dos
  majors de Vite en el árbol y `astro check` falla por una incompatibilidad de tipos
  que no tiene efecto en runtime. El motivo largo está en `astro.config.mjs`.

## Override consciente: la tira gira sola

`FeaturedStrip.astro` tiene **autoplay sin controles**. Esto contradice el CLAUDE.md a
propósito, por decisión del dueño del proyecto tomada después de que se le presentara el
conflicto por escrito. El brief lo prohíbe en tres lugares: línea 46 (*"scroll-snap por
CSS puro, cero JS"*), línea 56 (*"sin controles ni autoplay"* — que es además la razón
declarada para no reusar el carousel del proyecto hermano) y línea 63 (descarta el ticker
por accesibilidad).

**El costo, para que quede registrado**: contenido que se mueve solo por más de cinco
segundos sin un mecanismo de pausa no cumple **WCAG 2.2.2 (Pause, Stop, Hide), nivel A**.
Todo el resto de la página cumple AA. Un botón de pausa visible lo resolvería; fue
descartado explícitamente.

Lo que sí hace el script, y que no son controles: cede mientras hay un dedo sobre la tira
(si no, le pelea al deslizamiento), se frena con la pestaña oculta (batería) y no arranca
bajo `prefers-reduced-motion: reduce`. Cualquiera de los tres se saca en una línea.

## Fotos en la carta

Cada plato lleva una miniatura cuadrada (80px en mobile, 112px desde `sm`) a la
izquierda, con el precio siempre alineado al borde derecho.

- **Cuatro platos van sin foto a propósito**: Vacío, Ensalada criolla, Queso y dulce y
  Ensalada de fruta. No existe una imagen honesta de esos platos en Commons, y ponerles
  la foto de otra cosa es exactamente lo que el flag `DEMO_MEDIA` existe para evitar.
  Esas filas ocupan el ancho completo, sin trama de "foto pendiente": repetida cuatro
  veces se lee como página rota, cuando la realidad es simplemente que no hay foto.
  Lo que las hace ver deliberadas es que el precio queda alineado igual que el resto.
- **Miniaturas dedicadas de 400px** en `public/demo/menu/`, no los originales de 1400px.
  A 80–112px de render la diferencia no se ve, y reusar los originales habría costado
  ~2MB de descarga en un sitio cuyo público es 100% mobile. El total son 286KB.
- **La atribución no va sobre cada miniatura**: a 80px el badge y la línea de crédito
  son ilegibles y tapan la comida. El aviso sube al encabezado de la sección y los
  créditos bajan a un bloque al pie, agrupados por autor y derivados de `media.ts`.
  Agregar una foto actualiza los créditos solo.
- Candidatos rechazados y por qué están registrados en `CREDITS.md`, para que nadie
  los vuelva a agregar: dos traían marcas comerciales de terceros en el encuadre.

## Responsive mobile — verificado

Medido con Chrome headless por CDP en 320/360/375/390/414/430 px más apaisado:

- Cero overflow horizontal en todos los anchos.
- Todas las áreas táctiles ≥ 44px (WCAG 2.2 SC 2.5.8 pide 24; se apuntó al estándar de
  plataforma). El logo del header y los enlaces del footer medían 16 y 20px.
- La barra fija inferior respeta `env(safe-area-inset-bottom)` y deja 49.8px de holgura
  sobre el footer. El token `--mobile-cta-h` suma el mismo inset para que el espacio
  reservado siga coincidiendo con la altura real de la barra.
- El recorte de la última card de la tira sobrevive en los 6 anchos.
- Nada depende de `:hover`.

**Pendiente, no resuelto**: en pantallas de 568–667px de alto la primera pantalla es todo
texto y la tira de comida queda bajo el pliegue (y=788 con viewport 667). El CTA sigue
accesible por la barra fija, así que no se pierde conversión, pero sí el enganche visual
que pide el brief. La corrección sería acortar el párrafo del hero de 4 líneas a 2.

## Actualizar precios desde Google Sheets

El dueño edita la planilla y toca **El Fogón → Publicar precios en la web** en el menú de
Google Sheets. Ese botón llama al deploy hook de Vercel, que arranca un build, y **ese
build es el que lee la planilla**. Vercel nunca la mira por su cuenta: sin tocar el botón
(o sin esperar al cron), el sitio no cambia.

La planilla vive en `SHEET_ID` dentro de `src/config/menu-source.ts`, en la pestaña
`Carta`, con estas columnas:

| id | categoria | plato | precio | descripcion | orgullo |
|---|---|---|---|---|---|
| `asado` | `parrilla` | Asado de tira | `19800` | Tira gruesa… | |
| `flan` | `postres` | Flan casero… | `5400` | El orgullo… | `si` |

Reglas que hay que respetar:

- **`Carta` tiene que ser la PRIMERA pestaña.** gviz ignora en silencio un nombre de hoja
  que no existe y devuelve la primera, con HTTP 200 — comprobado. Y opensheet directamente
  no acepta el nombre, solo el índice. Por eso la validación no confía en la dirección: si
  la fila 1 no empieza con `id, categoria, plato, precio, descripcion`, se rechaza la
  fuente entera.
- **La columna `id` no se toca.** Es la clave con la que se buscan las fotos. El `plato`
  se puede renombrar libremente; el `id`, no. Está protegida con advertencia en la hoja.
- **El precio va sin puntos ni signos**: `19800`, no `$19.800`. Un `19.800` se rechaza a
  propósito en vez de "arreglarse": también puede leerse como 19,8, y adivinar mal con
  plata es el error que todo esto trata de evitar.
- **Nada más en esa planilla.** El `SHEET_ID` está en un repo público, así que cualquiera
  puede leerla. Los precios ya son públicos; los costos y los datos de proveedores no.

### Qué pasa si algo falla

```
1. gviz CSV      →  si falla
2. opensheet     →  si falla
3. menu.ts       →  los precios commiteados, y el build GRITA
```

El escalón 3 **nunca** deja la carta vacía ni con ceros, y **no finge frescura**: la página
muestra la fecha commiteada, no la de hoy. Un fallback silencioso con fecha de hoy sería
peor que no tener fecha.

En `astro dev` no se lee la planilla, para no pegarle a Google en cada reinicio. Para
probar el camino real en local: `READ_MENU_FROM_SHEET=1 npm run build`.

## Deploy

- Repo: `github.com/Susano111014/fogon-don-nino-landing`, rama `main`
- Producción: `https://fogon-don-nino-landing.vercel.app`
- Un push a `main` dispara el deploy automáticamente

**`vercel.json` declara `framework`, `buildCommand` y `outputDirectory` a propósito.**
El proyecto se creó con `vercel link`, que **no** corre la detección de framework: quedó
con preset `Other` y salida `public/`. Un deploy por CLI igual funcionaba, pero un build
disparado por Git lee la configuración del proyecto, así que habría servido la carpeta
`public/` cruda en vez del sitio compilado. El proyecto hermano, creado con un `vercel`
a secas, tomó el preset Astro solo y nunca mostró el problema.

Importa más que de costumbre porque el sentido de conectar Git es un Deploy Hook que
dispara el dueño desde una planilla, sin nadie mirando el build.

**No agregar claves de comentario a `vercel.json`.** Su esquema declara
`additionalProperties: false`, así que una clave `"//"` invalida el archivo. `vercel build`
en local **no** aplica esa validación y pasa igual: el build de la nube falla en 0 ms sin
mensaje útil. Cualquier explicación va acá, no en el JSON.

## Estado conocido

`npm audit` reporta vulnerabilidades cuya única corrección disponible es subir a
Astro 7. El stack está fijado en Astro 5 por decisión de producto, y 5.18.2 ya es la
última 5.x. Los avisos aplican a features que esta página no usa (`define:vars`,
server islands, view transitions) y el sitio es estático con `noindex`.
