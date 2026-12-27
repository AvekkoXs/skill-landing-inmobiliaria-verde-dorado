# Skill: landing inmobiliaria premium en verde bosque y dorado

Convierte los PDF y renders de un proyecto inmobiliario en una web elegante para inversionistas, con Claude Code. Verde bosque, dorado y crema, fotos protagonistas y cifras claras.

**[Ver una web real creada con este proceso →](https://proyecto-berakah.netlify.app)** (prototipo del proyecto Berakah)

**In English:** a Claude Code skill that turns real estate PDFs and renders into an elegant investor landing page in forest green, gold, and cream. Missing data is labeled "to be confirmed" instead of invented, and an automated audit checks contrast, cropped images, alt text, and overflow.

![Portada de ejemplo de un proyecto ficticio, en verde bosque, dorado y crema](ejemplo/captura.png)

*La imagen es de un proyecto ficticio incluido en [`ejemplo/`](ejemplo/).*

## El estilo

| Color | Código | Uso |
| --- | --- | --- |
| Verde bosque | `#263B1D` | Portada, contacto y pestañas |
| Verde oliva | `#2F4521` | Franja de cifras |
| Dorado | `#D4BC6A` | Titulares y botones |
| Crema | `#F5F3EC` | Fondo general |

La página puede incluir portada con curva, cifras clave, tipologías en pestañas, tabla comparativa, zonas comunes, plano interactivo y formulario.

## El problema

El material de un proyecto inmobiliario suele llegar en PDF y láminas con datos incompletos o que se contradicen. Al pasarlo a una web es fácil inventar una cifra, recortar una fachada o dejar botones que no hacen nada. Para alguien que decide si invierte, cualquiera de esas cosas resta confianza.

## Qué hace la skill

1. **Lee el material** completo y anota las contradicciones.
2. **Construye** la página en HTML, CSS y JavaScript. Lo que falta aparece como "Por confirmar".
3. **Audita** en celular, tableta y escritorio.
4. **Publica** en Netlify solo después de recibir un sí.
5. **Entrega** el enlace y la lista de datos pendientes.

## Instalación

En Claude Code:

```text
/plugin marketplace add AvekkoXs/skill-landing-inmobiliaria-verde-dorado
/plugin install landing-inmobiliaria@avekkoxs
```

Abre la carpeta con tus PDF e imágenes y pide, por ejemplo:

> Crea una landing para inversionistas con el material de esta carpeta. Usa el estilo bosque y dorado.

Si tu proyecto ya tiene marca, la skill usa sus colores y tipografía.

## Cómo usé Claude

Diseñé el prototipo de la web de Berakah con Claude Code en aproximadamente una hora. Planeé los prompts antes de empezar, así que las correcciones durante el proceso fueron mínimas. Después convertí ese proceso en una skill: las reglas sobre los datos, el orden de trabajo, la auditoría y los pasos de publicación. Claude también ayudó a preparar este repositorio, su ejemplo y sus pruebas.

## Qué se corrigió en la skill

Al probar el auditor con una [página con errores a propósito](tests/pagina-con-errores.html), la primera versión detectó 2 de los 4 textos con poco contraste. Fallaba con textos transparentes y con colores `oklch`. También daba un resultado falso sobre degradados.

La versión actual detecta los 4 y separa los textos sobre fotos o degradados en una lista para revisar a mano.

## Pruebas

```bash
pip install -r tests/requirements.txt
playwright install chromium
pytest
```

Son 8 pruebas en un navegador real: los errores a propósito, el ejemplo en tres anchos con sus dos pestañas, y el uso con teclado.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `skills/landing-inmobiliaria/SKILL.md` | Proceso que sigue Claude |
| `skills/landing-inmobiliaria/references/estilo.md` | Colores, tipografía y composición |
| `skills/landing-inmobiliaria/references/netlify.md` | Publicación |
| `skills/landing-inmobiliaria/scripts/auditar.js` | Auditoría para el navegador |

## Límites

- El auditor no reemplaza una prueba con lector de pantalla ni con un teléfono físico.
- La skill señala los datos que se contradicen, pero no decide cuál es correcto.
- El formulario es una demostración: no envía ni guarda datos.

## Licencia

[MIT](LICENSE)
