"""Prueba el auditor en un navegador real. Uso: pytest"""
import os
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).parent.parent
AUDITOR = (RAIZ / "skills/landing-inmobiliaria/scripts/auditar.js").read_text(encoding="utf-8")
EJEMPLO, ERRORES = RAIZ / "ejemplo/index.html", RAIZ / "tests/pagina-con-errores.html"


@pytest.fixture(scope="module")
def navegador():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.getenv("CHROME") or None)
        yield b
        b.close()


def abrir(navegador, archivo, ancho=1280):
    pagina = navegador.new_page(viewport={"width": ancho, "height": 800})
    pagina.goto(archivo.as_uri(), wait_until="domcontentloaded")
    return pagina


def test_detecta_los_errores_a_proposito(navegador):
    r = abrir(navegador, ERRORES).evaluate(AUDITOR)
    assert [c["texto"] for c in r["contraste"]] == [
        "gris claro", "texto transparente", "color oklch", "velo a medias"]
    assert r["revisarAMano"] == ["sobre degradado"]
    assert [i["porcentaje"] for i in r["recortadas"]] == [75]
    assert r["rotas"] == ["no-existe.webp"]
    assert len(r["sinAlt"]) == 1
    assert r["desborde"] > 0


@pytest.mark.parametrize("ancho", [375, 768, 1280])
@pytest.mark.parametrize("pestana", ["Casas", "Apartamentos"])
def test_el_ejemplo_no_tiene_problemas(navegador, ancho, pestana):
    pagina = abrir(navegador, EJEMPLO, ancho)
    pagina.get_by_role("tab", name=pestana).click()
    r = pagina.evaluate(AUDITOR)
    assert r == {"contraste": [], "revisarAMano": [], "recortadas": [], "rotas": [], "sinAlt": [], "desborde": 0}


def test_el_ejemplo_funciona_con_teclado(navegador):
    pagina = abrir(navegador, EJEMPLO)
    pagina.get_by_role("tab", name="Casas").focus()
    pagina.keyboard.press("ArrowRight")
    assert pagina.get_by_role("tab", name="Apartamentos").get_attribute("aria-selected") == "true"
    assert pagina.locator("#p2").is_visible() and not pagina.locator("#p1").is_visible()
    pagina.get_by_role("button", name="Probar formulario").click()
    assert pagina.evaluate("document.activeElement.id") == "nombre"
    assert pagina.locator("#e-correo").inner_text()
