// Pegar en la consola o en la herramienta de JavaScript del navegador. Devuelve los problemas medibles.
(async () => {
  document.querySelectorAll('img').forEach(i => i.loading = 'eager');
  await new Promise(r => setTimeout(r, 1500));

  // El navegador convierte cualquier formato (rgb, hsl, oklch, color-mix...) a [r, g, b, alfa].
  const lienzo = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const color = c => { lienzo.clearRect(0, 0, 1, 1); lienzo.fillStyle = c; lienzo.fillRect(0, 0, 1, 1); const d = [...lienzo.getImageData(0, 0, 1, 1).data]; d[3] /= 255; return d; };
  const mezclar = (arriba, abajo) => abajo.map((v, i) => arriba[i] * arriba[3] + v * (1 - arriba[3]));
  const luz = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };

  const contraste = [], revisarAMano = [];
  for (const e of document.querySelectorAll('body *')) {
    if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) || !e.getClientRects().length || getComputedStyle(e).visibility === 'hidden' || e.closest('svg') || [e, e.parentElement].some(x => x.clientWidth === 1)) continue; // omite texto solo para lectores de pantalla
    const s = getComputedStyle(e), texto = e.textContent.trim().slice(0, 30), capas = [];
    let imagen = false;
    for (let n = e; n; n = n.parentElement) {
      const f = getComputedStyle(n), c = color(f.backgroundColor);
      if (f.backgroundImage !== 'none') { imagen = true; break; }
      if (c[3]) capas.push(c);
      if (c[3] === 1) break;
    }
    if (imagen) { revisarAMano.push(texto); continue; } // sobre foto o degradado no hay un solo color de fondo
    const fondo = capas.reduceRight((abajo, capa) => mezclar(capa, abajo), [255, 255, 255]);
    const a = luz(mezclar(color(s.color), fondo)), b = luz(fondo), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    const grande = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 700);
    if (r < (grande ? 3 : 4.5)) contraste.push({ texto, razon: +r.toFixed(2) });
  }

  const imgs = [...document.images].filter(i => i.getAttribute('src'));
  const recortadas = imgs.filter(i => i.naturalWidth && i.clientHeight && getComputedStyle(i).objectFit === 'cover').map(i => {
    const a = i.clientWidth / i.clientHeight, b = i.naturalWidth / i.naturalHeight;
    return { src: i.getAttribute('src').slice(0, 80), porcentaje: Math.round((1 - Math.min(a / b, b / a)) * 100) };
  }).filter(x => x.porcentaje > 1);
  return {
    contraste, revisarAMano, recortadas,
    rotas: imgs.filter(i => !i.naturalWidth).map(i => i.getAttribute('src').slice(0, 80)),
    sinAlt: [...document.images].filter(i => !i.hasAttribute('alt')).map(i => i.src.slice(0, 80)),
    desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth
  };
})()
