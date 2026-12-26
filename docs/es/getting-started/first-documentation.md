---
title: Documenta tu primer sistema
description: Lanza un prompt, lee los documentos que escribe la edición gratuita y comprueba el resultado.
---

# Documenta tu primer sistema

## El prompt { #the-prompt }

```text title="Prompt"
Use rup-flow to document this system in docs/rup, in English:
an online shop where customers place orders for products.
Actor: Customer. Requirement RF-001: a customer can place an order for one or
more products. Rules: an order has at least one line; a line quantity cannot
exceed stock.
```

Cuanto más indiques, menos tendrá que preguntar el agente. Lo que no indiques se
marca como *asumido* o va a las preguntas abiertas.

## Qué ocurre { #what-happens }

1. El agente lee `rup.config.json`, o ejecuta `init` para crearlo.
2. Enumera las lagunas. Las preguntas bloqueantes (reglas que cambian el modelo) te las hace;
   el resto quedan marcadas.
3. Escribe el modelo de dominio, los actores, los requisitos, el caso de uso y las
   clases de análisis.
4. Renderiza los diagramas y ejecuta `check`.
5. Informa de los ficheros creados, las preguntas abiertas, las comprobaciones que no se han ejecutado y
   el siguiente paso.

## Qué obtienes { #what-you-get }

```text
docs/rup/
├── README.md
├── 00-domain-model/   README.md, domain-model-simple.puml/.svg
├── 01-requirements/   README.md, actors.md, requirements.md, use-cases/createOrder/
├── 02-analysis/       README.md, class-diagram.puml/.svg
└── 05-quality/        open-questions.md
```

Abre `docs/rup/README.md` y sigue los enlaces.

## Compruébalo tú { #check-it-yourself }

```console
node scripts/rup.mjs check --root .
```

`check` informa de enlaces rotos, fuentes de diagramas desequilibradas, imágenes sin generar y un
índice de casos de uso obsoleto. No demuestra que el UML sea semánticamente correcto; mira
las imágenes generadas.

<div class="site-callout" markdown>

**Pasado el primer minuto:** cuando pidas diseño, trazabilidad o código, el
agente te dirá claramente que forma parte de [rup-flow Pro](../pro/index.md) y
no se lo inventará.

</div>
