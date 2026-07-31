# CLAUDE.md — El Fogón de Don Nino (Landing Page)

Contexto de producto, contenido y arquitectura de esta landing. **Leer completo antes de escribir código.** Documenta el negocio, el tono, la estructura de secciones, las decisiones técnicas y los datos de demo. Es la fuente de verdad; si algo no está acá, preguntar antes de inventarlo.

## Qué es este proyecto

Landing page de **"El Fogón de Don Nino"**, una parrilla de barrio con más de 40 años. Objetivo de negocio: que el visitante sienta hambre y termine reservando o pidiendo por WhatsApp — con foco en las reservas de fin de semana, cuando el salón se llena por completo.

Es una **demo funcional**: el restaurante no es un cliente real todavía, pero los datos de contacto, mapa y horarios tienen que funcionar de verdad (ver "Datos de demo").

## Relación con el proyecto hermano (leer esto o vas a mezclar reglas)

Este proyecto vive al lado de `landingPages/Arquitectura_Paisajismo` (Estudio Verde) y comparte stack y convenciones de código, **pero tiene reglas de contenido opuestas en un punto crítico**:

| | Estudio Verde | El Fogón de Don Nino |
|---|---|---|
| Precios en la página | **Prohibidos** | **Obligatorios** (menú completo con precios) |
| Dirección exacta | **Prohibida** (solo "Rosario, con cita previa") | **Obligatoria** + Google Maps embebido |
| Paleta | Verdes suaves, tierra, beige cálido | Fuego: rojos, naranjas, brasa, madera, negro |
| Tono | Cercano, sereno, artesanal | Orgulloso, caluroso, apetitoso |

No copiar reglas de un proyecto al otro. Sí copiar **convenciones de código** (ver "Arquitectura técnica").

## Identidad, tono y filosofía

El corazón de esta landing es el **orgullo de barrio**. No es un restaurante "de autor" ni una franquicia: es un lugar tradicional y familiar, donde se siente el calor de las brasas y la pertenencia a la zona.

Cómo se traduce eso al copy:

- **Orgullo, no humildad falsa.** "Más de 40 años en el barrio" es una credencial, se dice con el pecho inflado.
- **Nacionalismo de barrio**, no de país. El orgullo es por *este* barrio y por los vecinos que vienen desde siempre, no por banderas ni consignas patrióticas genéricas.
- **Hogareño.** Se come como en casa: mesa larga, sobremesa, el mismo mozo desde hace veinte años. Nombrar lo familiar, no solo la comida.
- **El flan casero es "el orgullo de la casa".** Tratarlo como personaje, no como un ítem más de la lista de postres.
- **Apetitoso antes que descriptivo.** Las descripciones del menú tienen que dar hambre: textura, humo, jugo, temperatura. Nada de fichas técnicas.

Anti-patrones de tono: lenguaje gastronómico pretencioso ("maridaje", "de autor", "experiencia culinaria"), tono corporativo de cadena, urgencia de marketing agresivo ("¡ÚLTIMOS LUGARES!").

## Estructura de contenido

Orden de secciones (mobile-first, es el orden real de scroll):

### 1. Header / Hero — el menú directo, arriba de todo

**Intención del cliente**: "que la gente sienta hambre apenas entre a la landing". Pero **no** se muestra el menú completo acá — solo lo suficiente para enganchar.

**Componente recomendado**: hero a sangre completa con foto de la parrilla (brasas visibles) + logo tipográfico + una línea de promesa, y **debajo, una tira horizontal de 5–6 destacados con foto** (`carousel carousel-center` de daisyUI, que es scroll-snap por CSS puro, cero JS).

Destacados sugeridos para la tira: asado, vacío, provoleta, milanesa napolitana, flan casero. Cubre la identidad parrillera + el orgullo de la casa.

Reglas de esta tira:

- **Foto grande y nombre corto. Sin precios.** El precio en el enganche activa evaluación racional antes de que aparezca el deseo. Los precios van en el body, cuando ya hay hambre.
- **La 6ª card tiene que quedar cortada en el borde** de la pantalla. Ese recorte es la señal de "hay más" que empuja el scroll hacia el menú completo. Es el mecanismo de enganche, no un detalle estético.
- En desktop la tira se expande a fila completa o grilla, pero mantiene el mismo recorte de "hay más" si no entran todos.

**No reusar `ProjectCarousel.astro` del proyecto hermano.** Comparte la misma base de daisyUI (`.carousel`), pero resuelve un problema distinto: ese componente muestra **un slide completo a la vez** (una imagen a todo el ancho), con flechas, dots, autoplay y caption por slide — controlado con ~70 líneas de JS propio. Acá el objetivo es otro: **varios ítems visibles al mismo tiempo** en una tira con scroll-snap, sin controles ni autoplay, resuelto solo con `carousel carousel-center` por CSS. Copiar el componente del hermano traería el problema equivocado (un slide grande) en vez de la tira de teasers que pide esta sección.

**Por qué no otros componentes** (ya evaluados, no volver a proponerlos):

- *Nav bar con categorías de menú como links*: es literalmente "el menú en el header", pero el texto no da hambre. Falla el objetivo.
- *Tabs o accordion*: correctos para el menú completo del body, no para el hero — esconden la comida detrás de un clic.
- *Menú como PDF o imagen*: mata SEO, accesibilidad y legibilidad en mobile. La recomendación de la industria es menú en HTML, nunca PDF descargable.
- *Marquee / ticker de nombres de platos*: gimmick, problemas de accesibilidad, y otra vez: texto que no da hambre.

También en el hero (o pegado a él): horarios resumidos y el CTA de reserva. En mobile, el CTA de WhatsApp va **sticky al fondo** de la pantalla.

### 2. Presentación — "Más de 40 años en el barrio"

Somos una parrilla de barrio local con más de 40 años en el barrio. Tono de orgullo (ver "Identidad"). Énfasis en lo hogareño: el calor de las brasas y lo familiar de la zona.

Esta sección es la que construye confianza antes de mostrar precios. Va **antes** del menú completo.

### 3. Body — el menú completo, con precios

Todas las categorías, con descripciones concretas y jugosas:

| Categoría | Ítems |
|---|---|
| Parrilla | asado, vacío, chorizo, morcilla, provoleta |
| Milanesas | (a definir variantes: común, napolitana, a caballo) |
| Pastas caseras | (a definir) |
| Ensaladas | (a definir) |
| Postres | flan casero (**el orgullo de la casa**, destacado visualmente sobre el resto) |

Reglas de presentación de precios:

- **Una sola fuente de verdad** para el menú y los precios (ver "Gestión de precios").
- Formatear con `Intl.NumberFormat("es-AR")`, nunca a mano.
- Mostrar visible una línea **"Precios actualizados al DD/MM/AAAA"**. Con la inflación argentina, un precio sin fecha es un precio que genera reclamos en el mostrador.
- **No inventar cifras y darlas por buenas.** Para la demo importa más la *coherencia relativa* (una parrilla completa cuesta más que una milanesa; una ensalada menos; el flan es barato pero es el orgullo) que la exactitud absoluta. Consultar al usuario o a una referencia actual antes de fijar números, y marcarlos como valores de demo.

### 4. Sub-sección: métodos de servicio

Tres modalidades, con igual peso visual:

- **Salón** — para comer ahí.
- **Para llevar** — take away.
- **Reservas para grupos grandes / cumpleaños** — esta es la de mayor valor por ticket; darle un empujón hacia el CTA de WhatsApp.

### 5. Localización y horarios

- **Google Maps embebido** con la ubicación exacta (a diferencia del proyecto hermano, acá la dirección exacta se muestra).
- Horarios: **martes a domingo, mediodía y noche. Lunes cerrado** — el "lunes nunca se abre" tiene que ser inequívoco, es la causa número uno de que alguien viaje al vacío.
- Agregar structured data `schema.org/Restaurant` con `openingHoursSpecification`, `address`, `servesCuisine` y `priceRange`. Es la ganancia de SEO local más grande y más barata de toda la página.
- Si se muestra un indicador "abierto ahora / cerrado", **calcularlo en el cliente con zona horaria `America/Argentina/Buenos_Aires`**. Calculado en build time va a estar mal casi siempre (el build corre en UTC, en el server del host).

### 6. CTAs

Dos, con roles distintos y jerarquía clara:

**CTA principal — WhatsApp / teléfono (reserva y pedidos)**

- **En esta demo, el botón enlaza a la página oficial de WhatsApp (`https://www.whatsapp.com/`), no a un chat `wa.me/<número>` con un negocio real.** Ver "Datos de demo" para el motivo. Cuando exista el cliente real, este link pasa a ser un `wa.me` con mensaje pre-cargado (reserva, día y cantidad de personas), que es el diseño de fricción-cero que corresponde a un producto real.
- `tel:` **no se implementa en la demo** (ver "Datos de demo") — el teléfono se muestra solo como texto de referencia visual.
- **Señal de escasez real, no inventada**: los fines de semana hay que reservar porque el salón se llena por completo. Va pegado al CTA, con esas palabras y sin exagerarlo.
- Sticky al fondo en mobile.

**CTA secundario — Instagram (seguir, no contactar)**

- Invitación a seguir la cuenta. Argumento: están **muy activos** y ahí publican **los platos del día**.
- **En esta demo, el link va a la home oficial de Instagram (`https://www.instagram.com/`), no a un `@handle` inventado** (ver "Datos de demo").
- Es un CTA de seguimiento y prueba social, no un canal de contacto. No mezclarlo visualmente con el CTA de WhatsApp.

## Gestión de precios sin entrar a la landing

El cliente preguntó cómo actualizar precios sin tocar la página. **En Argentina esto no es una comodidad, es un requisito estructural**: con la inflación, los precios cambian seguido, y una landing que exige un desarrollador por cada ajuste queda desactualizada en semanas.

### Recomendación: Google Sheets como fuente de precios

El dueño edita una planilla desde el celular; el sitio la lee en el build.

**Por qué esta y no otra**: es gratis, no requiere aprender una herramienta nueva ni crear cuentas, funciona desde la app de Google Sheets en el teléfono, y admite que lo haga cualquiera del local sin capacitación. Para un dueño de parrilla de barrio, la barrera de adopción es *el* factor decisivo — no las features.

**Cómo**: la planilla se publica y se lee al build (vía la Sheets API o un proxy tipo `opensheet`), con la respuesta mapeada al mismo tipo `MenuItem` que usa el código.

**Tradeoffs y mitigaciones** (importantes, no omitir):

- Un cambio en la planilla **no aparece hasta el próximo build**. Mitigar con un rebuild programado diario en el host y/o un webhook de "publicar". Un precio desactualizado unas horas es tolerable; uno mal mostrado en el mostrador no.
- La planilla tiene que ser **pública** para leerla sin credenciales. Los precios ya son públicos, así que no hay filtración — pero **no poner nada más en esa planilla** (ni teléfonos de proveedores, ni costos, ni datos de empleados).
- Si la planilla se rompe o queda inaccesible, el build **debe fallar de forma ruidosa o caer a los últimos precios conocidos**, nunca renderizar el menú vacío o con precios en cero.

### Alternativa si además quieren editar fotos y descripciones

**Sveltia CMS** — CMS git-based, gratis y open source, con panel de administración en `/admin`: UI moderna, mobile, dark mode, subida de imágenes por drag & drop. Es el sucesor de Decap CMS (que quedó estancado) y ya corre en cientos de sitios en producción, con 1.0 GA prevista para principios de 2026.

Contra: el dueño necesita una cuenta de GitHub. Para editar solo números, la planilla gana; si van a tocar fotos y textos, el panel lo vale.

### Anti-patrones (descartados, no proponerlos de nuevo)

- **Menú como imagen o PDF que el dueño reemplaza**: fricción cero para él, pero destruye SEO, accesibilidad y legibilidad en mobile — que es el 100% del caso de uso.
- **Headless CMS pago** (Sanity, Contentful, Storyblok): sobredimensionado y con costo mensual para una carta de una parrilla.
- **"Avisame por WhatsApp y yo lo cambio"**: no cumple el requisito y crea dependencia permanente del desarrollador.

## UI/UX

### Cómo tiene que verse

- **Los colores del fuego**: rojos, naranjas, el naranja-brasa. Madera y negro como base.
- **Apetitoso.** La foto manda: primero la imagen de la comida, después el texto.
- **Mobile first**, y responsive real en notebook y desktop (no un mobile estirado).

### Paleta de referencia (punto de partida, a validar)

- Brasa / naranja incandescente (acento y CTA): `#E2571E` – `#F08A24`
- Rojo profundo de carne asada: `#9E2A2B`
- Negro carbón (fondo dominante): `#151210`
- Madera cálida (superficies, tarjetas): `#6B4A2F` – `#A9743F`
- Crema de plato / texto sobre oscuro: `#F2E8DC`

Nota de contraste: sobre fondo carbón, el naranja brasa funciona como acento pero **hay que medir contraste AA en textos chicos, no estimarlo**. Si un texto naranja sobre negro no llega al ratio, el texto va en crema y el naranja queda para bordes, íconos y el fondo del CTA. Hay precedente directo de esta trampa en el proyecto hermano (ver "Convenciones de CSS heredadas").

### Tipografía

Títulos con carácter (una serif o slab robusta, tipo cartel de parrilla pintado a mano), cuerpo en una sans muy legible. El logo es el nombre bien tipografiado. Autohospedar las fuentes con `@fontsource-variable/*` y exponerlas como `--font-display` / `--font-sans`, igual que en el proyecto hermano.

## Arquitectura técnica

Mismo stack y convenciones que `Arquitectura_Paisajismo`, para que los dos proyectos se mantengan igual:

**Stack**: [Astro](https://astro.build) 5 + [Tailwind CSS](https://tailwindcss.com) v4 (vía `@tailwindcss/vite`) + [daisyUI](https://daisyui.com) v5, con tema custom por CSS (`@plugin "daisyui/theme"`). Node 24.x. Deploy en Vercel.

**Por qué sigue sirviendo acá**: la landing es casi toda estática (la única interactividad real es el carousel — que en daisyUI es CSS puro — y el indicador de "abierto ahora"), así que Astro entrega HTML sin JS de más. daisyUI se tematiza por CSS, lo que permite montar una paleta de fuego sin pelear contra los defaults de la librería.

### Convenciones de CSS heredadas del proyecto hermano (no re-derivarlas)

Estas ya se pagaron con bugs reales en Estudio Verde. Copiarlas de entrada:

- **`@import "tailwindcss" source(none)` + `@source "../**/*.{astro,ts}"` explícito.** La detección automática de Tailwind saltea lo que lista `.gitignore`, y Vercel no sube `.gitignore` — así el build en la nube escaneaba archivos que el build local no, y generaba un CSS distinto (más grande) que el verificado localmente. Peor: permitía que nombres de clase sueltos de archivos de prosa (`README.md`, `CLAUDE.md`) se filtraran al bundle de producción. Declarar la fuente hace que los dos builds sean idénticos byte a byte.
- **`@plugin "daisyui" { themes: false; }`** — solo se emite el tema propio, sin arrastrar los temas por defecto de la librería como CSS muerto.
- **Colores en OKLCH, no en hex crudo.** La paleta de este documento está en sRGB hex por legibilidad; en el tema van convertidos a OKLCH.
- **Tokens de fuente `--font-sans` y `--font-display`** (no `font-heading` / `font-body`), y fuentes autohospedadas vía `@fontsource-variable/*`.
- **Contraste verificado con números, no a ojo.** Precedente concreto: en Estudio Verde la terracota de marca daba 2.49:1 sobre el fondo y fallaba AA de plano; hubo que oscurecerla a un tono propio para links (5.57:1). Acá el riesgo es igual o mayor, porque el naranja brasa sobre carbón es justo el tipo de combinación que *parece* legible y no lo es. Medir antes de fijar.

**Layout de archivos** (espejar el del proyecto hermano):

```
src/
  components/      un componente .astro por sección
  config/
    site.ts        contacto, dirección, horarios, links
    menu.ts        menú + precios + lastUpdated (fuente única)
    media.ts       imágenes de demo + flag DEMO_MEDIA
  layouts/
    BaseLayout.astro
  pages/
    index.astro
  styles/
    global.css     Tailwind + tema daisyUI + tokens de fuente
```

**Pendiente antes de codear**: dominio, fotos reales, y las cifras del menú.

## Datos de demo (funcionales, pero con límites claros)

El pedido es que los datos mock **funcionen**. La mayoría se puede hacer funcionar de verdad (mapa, horarios); para contacto (WhatsApp, Instagram, teléfono) "funcionar" significa enlazar a algo real sin exponer a un tercero — ver la resolución en cada subsección.

Todo va centralizado en `src/config/site.ts`, nunca hardcodeado en los componentes.

### Zona y mapa — se puede hacer funcionar

Barrio propuesto: **Mataderos, CABA**. Es el barrio con la asociación cultural más fuerte con el asado y la tradición criolla en Argentina, así que "40 años en el barrio" y el orgullo de zona cierran solos.

- El embed de Google Maps por iframe **funciona sin API key** (el endpoint legacy de embed no pide proyecto de Google Cloud ni facturación). La Maps Embed API oficial es gratis pero exige API key y cuenta de billing: para un mapa estático con un pin, no hace falta.
- **Verificar que el embed resuelva al barrio correcto** antes de darlo por bueno. Una dirección plausible pero inexistente cae en otro punto del mapa y nadie lo nota hasta que un cliente viaja al lugar equivocado.
- Usar una esquina comercial (un local es un lugar público, no hay problema de privacidad). No usar la dirección de una parrilla real que exista: confunde a la gente y perjudica a un negocio ajeno.

### Teléfono / WhatsApp — resuelto para la demo

**Decisión (2026-07-29):** no se linkea a un chat de WhatsApp de un número real. Se reemplaza por dos piezas separadas, cada una con una función distinta:

- **CTA de "reservá por WhatsApp"** → enlaza a la **página oficial de WhatsApp** (`https://www.whatsapp.com/`), no a un `wa.me/<número>`. El botón funciona (abre un sitio real), pero no le manda un mensaje a nadie. Es la salida correcta para una demo: no hay negocio real detrás todavía, así que no hay número real al que enrutar el CTA.
- **Número de teléfono mostrado como texto** (en el footer / sección de localización) → un **número de ejemplo, explícitamente marcado como tal**, con formato reconocible como ficticio (convención tipo "555" usada en cine, adaptada a formato argentino): `+54 9 11 5555-0100`. Va **sin `tel:`** (no es un link, no se puede tocar para llamar) y con la etiqueta visible `(número de ejemplo)` al lado. Verificado: Argentina no tiene, a diferencia de EE.UU., un bloque oficial de ENACOM reservado para uso ficticio — por eso el número queda como texto inerte y etiquetado, en vez de presentarlo como si fuera real y funcional.

`WHATSAPP_NUMBER` en `site.ts` queda documentado como placeholder explícito (`null` o el string de ejemplo de arriba) hasta que exista un cliente real con un número propio.

### Instagram — mismo criterio, misma resolución

**Decisión (2026-07-29):** el CTA de Instagram enlaza a la **home oficial de Instagram** (`https://www.instagram.com/`), no a un `@handle` inventado bajo el nombre del restaurante. Mismo motivo que WhatsApp: un handle inventado que resulte estar ocupado manda tráfico y credibilidad a la cuenta de un desconocido; el link a la plataforma oficial es funcional de verdad sin ese riesgo.

`INSTAGRAM_URL` en `site.ts` queda como `https://www.instagram.com/` hasta que exista un cliente real con handle propio — no como link roto ni como TODO sin resolver.

### Fotos — aplicar la disciplina que ya existe en el proyecto hermano

Estudio Verde ya resolvió esto en `src/config/media.ts`: un flag `DEMO_MEDIA`, cada imagen con `alt` que describe **la escena y nunca de quién es el trabajo**, más `credit` con autor y licencia visible en la página, y un badge de "imagen de referencia".

Acá aplica igual: fotos de comida de terceros **no se presentan como los platos de la casa**. Mismo flag, mismos créditos, mismo badge. Es exactamente el modo de falla que ese flag existe para prevenir.

## Restricciones duras

1. **Los precios van sí** — pero desde una única fuente, formateados con `Intl`, y con fecha de actualización visible.
2. **El lunes cerrado tiene que ser imposible de pasar por alto.**
3. **La dirección exacta se muestra** (opuesto al proyecto hermano).
4. **El menú es HTML, nunca un PDF ni una imagen de la carta.**
5. **Nada de datos de contacto inventados que puedan caer en un tercero real** (ver "Datos de demo").
6. **El CTA de Instagram no se mezcla con el de contacto**: seguir ≠ reservar.

## Buenas prácticas para el agente que construya esto

- Leer este archivo completo antes de generar copy o estructura. Si algo no está definido, preguntar en vez de inventar.
- Chequear cada sección contra las restricciones duras **al terminarla**, no al final de todo.
- Mobile primero de verdad: revisar en viewport de 375px antes de mirar desktop.
- Levantar el dev server y **verificar visualmente** (paleta, contraste, scroll de la tira de destacados, mapa) antes de decir que está listo. Que compile no significa que esté bien.
- No dar por hecho un precio, un número de teléfono ni una dirección: los tres son datos que, si están mal, le cuestan plata o tiempo a alguien real.

## Fuentes consultadas

- [Web Design for Restaurants & Hospitality: Reservations, Menus, Mobile-First UX (2026)](https://thebomb.ca/blog/web-design-restaurants-hospitality-2026/)
- [Top Restaurant Website Design in 2026 — RichMenu](https://richmenu.io/top-restaurant-website-design/)
- [Best CTA Placement Strategies For 2026 Landing Pages](https://www.landingpageflow.com/post/best-cta-placement-strategies-for-landing-pages)
- [How to Build a Serverless Astro.js + Google Sheets Auto-Updating CMS](https://iabhinavj.com/blog/astro-google-sheets-cms/)
- [Using Google Sheets as your CMS — Enterspeed](https://www.enterspeed.com/blog/using-google-sheets-as-your-cms)
- [Sveltia CMS — Free, open source, Git-based headless CMS](https://sveltiacms.app/en/)
- [6 Best Decap CMS Alternatives in 2026](https://sitepins.com/blog/decapcms-alternatives)
- [Embedding Google Maps in an iFrame without an API Key](https://observablehq.com/@mariodelgadosr/embedding-google-maps-in-an-iframe-without-an-api-key)
- [The Maps Embed API quickstart — Google](https://developers.google.com/maps/documentation/embed/quickstart)
