---
title: Documentar un sistema
description: Pasa de una idea a un conjunto de documentación RUP revisado con la edición gratuita.
---

# Documentar un sistema

## 1. Plantea el objetivo { #1-state-the-objective }

Una frase: para qué sirve el sistema y para quién. El agente la reformula antes de
modelar; corrígela en ese momento.

## 2. Responde las preguntas bloqueantes { #2-answer-the-blocking-questions }

El agente separa las preguntas que cambian el modelo (una regla, un actor, un estado)
de los detalles. Hace las del primer tipo y sigue con el resto marcado como
*asumido*. Lo que no respondas se queda en `05-quality/open-questions.md`.

## 3. Revisa el modelo de dominio { #3-review-the-domain-model }

Abre `00-domain-model/README.md`. Revisa el diccionario de entidades y las reglas de
negocio. Una regla marcada como *asumida* es una pregunta para ti, no una decisión.

## 4. Revisa los requisitos { #4-review-the-requirements }

`01-requirements/requirements.md` recoge los requisitos funcionales (`RF-xxx`) y no funcionales
(`RNF-xxx`) con su origen y quién los ha confirmado. Cada RF debería
tener al menos un caso de uso, y cada caso de uso al menos un RF.

## 5. Revisa cada caso de uso { #5-review-each-use-case }

Abre la ficha. Revisa el flujo principal, los flujos alternativos, las precondiciones y
las postcondiciones. Abre `specification.svg`: la ficha y el diagrama deben describir
los mismos caminos; si difieren, manda la especificación.

## 6. Marca lo revisado { #6-mark-what-is-reviewed }

Cambia `status` en el front matter de `draft` a `reviewed` en los artefactos
que hayas aceptado. El agente nunca promociona un artefacto por su cuenta.

## 7. Comprueba { #7-check }

```console
node scripts/rup.mjs check --root .
```

## Hasta dónde llega la edición gratuita { #where-the-free-edition-stops }

El diseño (clases, secuencias, modelo de datos, despliegue), las fichas de implementación,
la trazabilidad y las auditorías pertenecen a [rup-flow Pro](../pro/documentation-set.md).
