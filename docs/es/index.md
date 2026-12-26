---
title: Documentación RUP y código, con cualquier agente de IA para programar
description: Convierte requisitos en documentación RUP con tu agente de IA para programar. La edición gratuita cubre lo básico; rup-flow Pro cubre todo el flujo de trabajo, en ambos sentidos.
hide:
  - toc
---

<div class="site-hero" markdown>

<div class="site-hero__copy" markdown>

<p class="site-eyebrow">Skill de documentación RUP · rup-flow 1.0</p>

# Documenta tu sistema y constrúyelo <span>a partir de los mismos modelos</span> { #document-your-system-and-build-it-from-the-same-models }

<p class="site-lead">rup-flow enseña a tu agente de IA para programar a convertir
requisitos en modelos y diagramas RUP. La edición gratuita cubre las primeras
disciplinas. rup-flow Pro cubre todo el flujo de trabajo, de los requisitos al
código y del código heredado de vuelta a los modelos.</p>

<div class="site-actions" markdown>

[Primeros pasos](getting-started/index.md){ .md-button .md-button--primary }
[Descubre qué añade Pro](pro/index.md){ .md-button }

</div>

</div>

<div class="site-preview" markdown>

<div class="site-logo-row" markdown>

![Logotipo de rup-flow, un árbol jerárquico de cajas](../assets/brand/rup-flow-logo.png){ loading=eager }

<p>prompt para tu agente</p>

</div>

```text
Use rup-flow to document this system in docs/rup, in English:
an online shop where customers place orders for products.
```

<p>lo que obtienes en docs/rup</p>

```text
README.md
00-domain-model/   dictionary, rules, diagram
01-requirements/   actors, requirements, use cases
02-analysis/       analysis classes
05-quality/        open questions
```

</div>

</div>

<div class="site-facts" markdown>

<div markdown>**MIT**<span markdown>Licencia de la edición gratuita</span></div>
<div markdown>**Node.js 18+**<span markdown>Docker solo para dibujar diagramas</span></div>
<div markdown>**14 diagramas**<span markdown>3 en Free y 11 en Pro, [míralos](diagrams/index.md)</span></div>
<div markdown>**Cualquier agente**<span markdown>Con terminal: [Claude, Codex, Gemini, Cursor y más](getting-started/compatible-agents.md)</span></div>

</div>

## Tres pasos { #three-steps }

<div class="site-grid" markdown>

<div class="site-card site-step" markdown>

<span class="site-step-number">01 · Instalar</span>

### Añade la skill { #add-the-skill }

Descomprime rup-flow en la carpeta de skills de tu agente.

[Instalar rup-flow](getting-started/installation.md)

</div>

<div class="site-card site-step" markdown>

<span class="site-step-number">02 · Pedir</span>

### Describe tu sistema { #describe-your-system }

El agente pregunta solo lo que no puede saber y después escribe los documentos.

[Escribe el primer prompt](getting-started/first-documentation.md)

</div>

<div class="site-card site-step" markdown>

<span class="site-step-number">03 · Comprobar</span>

### Renderiza y verifica { #render-and-verify }

Dibuja los diagramas y ejecuta `check` sobre la estructura, los enlaces y las imágenes generadas.

[Dibujar y revisar](guides/render-and-check.md)

</div>

</div>

## Un flujo de trabajo, dos ediciones { #one-workflow-two-editions }

<p class="site-section-intro">Cada página de este sitio dice qué edición
describe. Las páginas y filas marcadas con <span class="rup-pro-tag">Pro</span> pertenecen a
rup-flow Pro; todo lo demás está en la edición gratuita.</p>

<div class="site-grid" markdown>

<div class="site-card site-card--linked" markdown>

### Free <span class="rup-free-tag">Free</span> { #free-free }

El modelo de dominio simplificado, los actores, los requisitos, los casos de uso
con su diagrama de estados de especificación, las clases de análisis y las
preguntas abiertas, dibujados con PlantUML. Licencia MIT.

[Empieza con la edición gratuita](getting-started/index.md)

</div>

<div class="site-card site-card--linked" markdown>

### Pro <span class="rup-pro-tag">Pro</span> { #pro-pro data-toc-label="Pro" }

El modelo de dominio por niveles, catorce tipos de diagrama, diseño,
implementación y trazabilidad, código en ambos sentidos, temas, Mermaid, el
explorador interactivo, paquetes de framework, bibliotecas de dominio y
subagentes.

[Explora Pro](pro/index.md)

</div>

<div class="site-card site-card--linked" markdown>

### Comparativa { #compared }

Cada diagrama, documento, flujo de trabajo y herramienta, marcado como Free o Pro.

[Compara las ediciones](pro/compare.md)

</div>

</div>

## Honesto por diseño { #honest-by-construction }

<div class="site-grid" markdown>

<div class="site-card" markdown>

### Cada afirmación tiene un origen { #every-statement-has-a-source }

*Confirmado* por ti, *observado* en el código, *asumido* por el agente o *abierto*
como pregunta. Una suposición nunca se escribe como un hecho.

</div>

<div class="site-card" markdown>

### Las reglas desconocidas se convierten en preguntas { #unknown-rules-become-questions }

Las reglas de negocio que faltan van a `open-questions.md` en lugar de inventarse
para que un documento parezca completo.

</div>

<div class="site-card" markdown>

### Dice lo que no ha hecho { #it-says-what-it-did-not-do }

No da un diagrama por renderizado o revisado si no se ha ejecutado el renderizado y
se ha mirado el resultado. Lo que queda fuera de tu edición se nombra, no se improvisa.

</div>

</div>

## Los diagramas { #the-diagrams }

<div class="rup-gallery" markdown>

<figure markdown>
![Modelo de dominio simplificado (claro)](../assets/gallery/light/domain-model-simple.svg#only-light){ loading=lazy }
![Modelo de dominio simplificado (oscuro)](../assets/gallery/dark/domain-model-simple.svg#only-dark){ loading=lazy }
<figcaption><a href="diagrams/domain-model-simple/">Modelo de dominio simplificado</a> <span class="rup-free-tag">Free</span></figcaption>
</figure>

<figure markdown>
![Clases de análisis (claro)](../assets/gallery/light/analysis-classes.svg#only-light){ loading=lazy }
![Clases de análisis (oscuro)](../assets/gallery/dark/analysis-classes.svg#only-dark){ loading=lazy }
<figcaption><a href="diagrams/analysis-classes/">Clases de análisis</a> <span class="rup-free-tag">Free</span></figcaption>
</figure>

<figure markdown>
![Secuencia de diseño (claro)](../assets/gallery/light/sequence.svg#only-light){ loading=lazy }
![Secuencia de diseño (oscuro)](../assets/gallery/dark/sequence.svg#only-dark){ loading=lazy }
<figcaption><a href="pro/diagrams-design/">Secuencia de diseño</a> <span class="rup-pro-tag">Pro</span></figcaption>
</figure>

</div>

[Abre el catálogo de diagramas](diagrams/index.md)

## Oriéntate { #find-your-way }

<div class="site-grid site-grid--two" markdown>

<div class="site-card" markdown>

### Guías { #guides }

Documentar un sistema, cambiar casos de uso, dibujar diagramas y resolver problemas.

[Abre las guías](guides/index.md)

</div>

<div class="site-card" markdown>

### Referencia { #reference }

Comandos, configuración, carpetas, identificadores y marcas de procedencia.

[Abre la referencia](reference/index.md)

</div>

<div class="site-card" markdown>

### Arquitectura { #architecture }

Estructura, comportamiento, ediciones, confianza y entrega, con diagramas.

[Abre la arquitectura](architecture/index.md)

</div>

<div class="site-card" markdown>

### Versiones { #releases }

Free `1.0` y Pro `1.2`: qué ha cambiado y cómo se corresponden las versiones.

[Abre las versiones](releases/index.md)

</div>

</div>

<div class="site-callout" markdown>

**Documentación actual:** este sitio describe rup-flow `1.0` (gratuita) y rup-flow
Pro `1.2.0`. Usa el selector de versiones cuando trabajes con otra línea de versiones, para
que los comandos y la configuración coincidan con la skill que has instalado.
[Cómo se corresponden las versiones](releases/versioning.md)

</div>
