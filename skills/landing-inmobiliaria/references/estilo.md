# Estilo "bosque y dorado"

Úsalo cuando el usuario pida este estilo o no tenga material de marca. Si hay marca, conserva la estructura y cambia los colores y la tipografía por los suyos.

## Color
```css
:root {
  --bosque: #263B1D;  /* portada, contacto y pie */
  --oliva: #2F4521;   /* franja de cifras */
  --dorado: #D4BC6A;  /* titulares y botones sobre verde */
  --crema: #F5F3EC;   /* fondo general */
  --arena: #EDEAE0;   /* secciones alternas */
  --carbon: #1E241E;  /* texto */
  --grafito: #4A5047; /* texto secundario */
  --madera: #7D5430;  /* "Por confirmar" y acentos sobre crema */
  --linea: #D5D0BF;
}
```
El dorado no tiene contraste suficiente sobre crema: ahí usa `--bosque` o `--madera`.

## Tipografía
Commissioner para todo. Titular de portada: peso 760, `clamp(2.6rem, 6.5vw, 4.5rem)`, interlineado .95 y espaciado -.022em. Texto: 17px con interlineado 1.6. Titulares en mayúscula inicial, no en versales.

## Composición
- Portada verde: texto a la izquierda y la foto más fuerte pegada al borde derecho e inferior, con una curva solo en la esquina superior izquierda. La curva no puede tapar la fachada.
- Debajo, una franja de tres cifras con líneas finas. Son datos, no tarjetas con iconos.
- Alterna crema, arena y verde para separar secciones. Radios de 4 a 6 px y sin sombras.
- Botón principal dorado con texto verde; secundario solo con borde.
- "Por confirmar" lleva subrayado punteado: se ve que falta el dato y no parece un error.
- Una sola transición (280 ms). Se anula con `prefers-reduced-motion`.
