# Publicar en Netlify

## Preparar la carpeta
Crea `netlify-dist/` solo con los archivos de la web: nunca PDF, láminas originales, `.claude`, `.git` ni datos personales. Comprueba con `grep` que no queden rutas locales ni menciones a herramientas internas. Incluye `<title>`, descripción, Open Graph (imagen absoluta, con la fachada completa) y favicon. El botón compartir usa `window.location.href`.

## Sitio y visibilidad
- Si hay varios equipos, pregunta cuál. Si el nombre está ocupado, ofrece 2 o 3 opciones y espera.
- Los sitios nuevos pueden nacer restringidos al equipo (`requiresSSOTeamLogin`). Tras la confirmación, desactívalo y verifica.

## Despliegue
El conector (`deploy-site`) no sube archivos: devuelve un comando `npx -y @netlify/mcp@latest ...`. Si el usuario pidió no usar terminal, no lo ejecutes: ofrece arrastrar `netlify-dist/` en la sección Deploys del mismo sitio, o ejecutar el comando si lo autoriza. Ejecútalo desde una copia aislada de la carpeta, porque sube el directorio actual.

## Verificar
El enlace responde 200 sin sesión; cada archivo coincide con el local; las imágenes cargan; sin errores de consola. En el plan gratuito Netlify inyecta un comentario y un distintivo "Powered by Netlify" en `index.html`, así que ese archivo difiere: avísalo.
