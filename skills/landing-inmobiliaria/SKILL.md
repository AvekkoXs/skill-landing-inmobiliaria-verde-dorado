---
name: landing-inmobiliaria
description: Construye, audita y publica una página web de presentación para inversionistas de un proyecto inmobiliario a partir de fichas en PDF, láminas y renders. Úsalo siempre que el usuario pida una landing, web demo, micrositio o "página para inversionistas" de un proyecto de vivienda, loteo, conjunto, torres, casas o centro comercial, aunque solo adjunte los PDF y las imágenes; también cuando pida auditar o publicar en Netlify una web así.
---

# Landing inmobiliaria para inversionistas

El lector es alguien que decide si invierte: necesita ver el producto real, entender las cifras y saber qué falta por definir. Una cifra inventada o una fachada recortada cuesta más credibilidad que una sección sencilla.

## 1. Material
- Trabaja solo con los archivos y la carpeta que el usuario indique.
- Lee los PDF completos (texto y páginas como imagen) y mira cada foto antes de diseñar.
- Si las láminas traen textos, logos o marcos impresos, recorta la fotografía y deja fuera el diseño de la lámina. No filtres, deformes ni alteres fachadas, plantas o planos.
- Anota las contradicciones entre fuentes (ciudad, áreas, precios, número de habitaciones que se ve en la planta, grafías del nombre). No las resuelvas por tu cuenta: publica "Por confirmar" y repórtalas al entregar.
- Lo que no exista (precios, áreas, contacto, fecha, política de privacidad) se muestra como "Por confirmar". Nada de lorem ipsum, fotos de relleno ni botones sin acción. Si sumas o derivas una cifra, dilo.

## 2. Construcción
HTML, CSS y JS sin compilación, con rutas relativas y fotos en WebP. Deriva paleta y tipografía del material de marca; si hay una guía de diseño disponible, síguela. Sin marca, o si piden este estilo, lee `references/estilo.md`. Presenta la propuesta en pocas líneas y construye sin esperar aprobación, salvo que el usuario pida lo contrario.

Secciones que suelen necesitarse (ajusta a lo que haya en las fuentes): portada con la foto más fuerte; cifras clave; tipologías en pestañas con galería, ficha y preselección en el formulario; tabla comparativa; visión y pilares; zonas comunes; plano interactivo con lista equivalente a lo que se toca en el mapa; contacto y formulario de demostración (dice claramente que no envía ni guarda); aviso legal de renders de referencia.

## 3. Auditoría
Sirve la carpeta en local y ejecuta `scripts/auditar.js` en el navegador (devuelve contraste insuficiente, imágenes recortadas, rotas o sin texto alternativo y desbordes; `revisarAMano` lista los textos sobre fotos o degradados, que debes comprobar a ojo). Revisa en móvil (375 px), tableta y escritorio. Además, a mano:
- Teclado: pestañas con flechas; visor con Escape y flechas, foco inicial en Cerrar y de vuelta al origen; menú móvil que recibe el foco al abrirse.
- Fotos y plantas completas (`object-fit: contain` o proporción natural); `cover` solo si no corta nada.
- `prefers-reduced-motion`; errores de formulario junto a cada campo y foco en el primero.
- El servidor local puede entregar CSS o JS en caché: recarga sin caché y versiona los enlaces (`styles.css?v=2`) al publicar.
- Al editar CSS con scripts o expresiones regulares, revisa el diff: es fácil borrar reglas vecinas.

## 4. Publicación
Lee `references/netlify.md`. Publicar es visible para terceros: muestra el subdominio y espera un sí antes de desplegar.

## 5. Entrega
Enlace, identificador del sitio para actualizar, qué se comprobó, qué no (lector de pantalla, teléfono físico) y la lista de datos contradictorios o pendientes. Breve.
