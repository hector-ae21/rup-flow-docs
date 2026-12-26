---
title: Entrega y ramas
description: Cómo se gestionan las ramas, las versiones y los lanzamientos de rup-flow, y cómo se publica esta documentación.
---

# Entrega y ramas

## Un repositorio, dos ramas { #one-repository-two-branches }

El código fuente vive en un único repositorio privado con dos ramas de larga duración. Lo que
se publica son los paquetes construidos a partir de ellas; el código fuente, no.

<div class="site-diagram" role="region" aria-label="Diagrama UML desplazable del modelo de ramas y versiones" tabindex="0" markdown>

![La rama main contiene la edición gratuita y se fusiona en la rama pro; las etiquetas de Git de cada rama disparan workflows de publicación que construyen los paquetes versionados gratuito y Pro; el sitio público de documentación describe ambos](../../assets/diagrams/light/branch-model.svg#only-light)
![La rama main contiene la edición gratuita y se fusiona en la rama pro; las etiquetas de Git de cada rama disparan workflows de publicación que construyen los paquetes versionados gratuito y Pro; el sitio público de documentación describe ambos](../../assets/diagrams/dark/branch-model.svg#only-dark)

</div>

| Rama | Contiene | Etiqueta de Git | Paquete |
| --- | --- | --- | --- |
| `main` | La edición gratuita | `vMAJOR.MINOR.PATCH` | `rup-flow-free-<version>.zip` |
| `pro` | `main` más la carpeta `pro/`: capa, construcción, tests, licencia | `pro-vMAJOR.MINOR.PATCH` | `rup-flow-pro-<version>.zip` |

`main` está completa y nunca contiene nada de Pro. Cuando un cambio llega a `main`, se fusiona
en `pro`, así que la construcción de Pro siempre contiene una versión gratuita conocida, y el
paquete Pro la indica. Ambas ramas solo admiten cambios mediante pull requests con
`CI complete`.

## Del cambio al paquete { #from-change-to-package }

<div class="site-diagram" role="region" aria-label="Diagrama UML desplazable del proceso de publicación" tabindex="0" markdown>

![Una pull request ejecuta la CI; cuando la CI está completa, se fusiona; una etiqueta de Git con la versión incrementada y el registro de cambios escrito inicia el workflow de publicación, que comprueba, construye y empaqueta; la release de GitHub lleva el ZIP versionado, que se sube a la ficha del marketplace](../../assets/diagrams/light/release-pipeline.svg#only-light)
![Una pull request ejecuta la CI; cuando la CI está completa, se fusiona; una etiqueta de Git con la versión incrementada y el registro de cambios escrito inicia el workflow de publicación, que comprueba, construye y empaqueta; la release de GitHub lleva el ZIP versionado, que se sube a la ficha del marketplace](../../assets/diagrams/dark/release-pipeline.svg#only-dark)

</div>

| Job | Comprobaciones |
| --- | --- |
| Validate | Formato de la skill, enlaces, ningún nombre con aspecto de ser sensible, ninguna plantilla Pro en el árbol gratuito |
| Test | La batería de tests de la CLI en Linux y Windows con Node.js 18 y 22 |
| Render | `init`, `new use-case`, `render` y `check` contra un servidor PlantUML real |
| Pro tests | La skill Pro construida: todos los comandos, el explorador, el proyecto de ejemplo y el paquete |

El workflow de publicación comprueba que la etiqueta de Git coincide con la versión de los
ficheros, ejecuta los tests, construye el paquete y lo adjunta a la release de GitHub con la
sección del registro de cambios como notas. Una versión publicada nunca se sobrescribe.

## Identidad de la versión { #version-identity }

Un paquete nombra su versión en tres sitios que deben coincidir: el nombre del fichero, los
metadatos de `SKILL.md` y la salida de `RUP version`. Pro nombra además la versión gratuita
que contiene. Consulta [Versionado y URL](../releases/versioning.md).

## Esta documentación { #this-documentation }

El sitio se construye con MkDocs Material y se publica con Mike, desde el repositorio público
`rup-flow-docs`. El selector de versiones usa el `MAJOR.MINOR` de la edición gratuita, y Pro
se documenta en la línea de la versión gratuita que contiene. Cada publicación aprobada
recibe una etiqueta de Git inmutable y una release de GitHub.

## Relacionado { #related }

[Ediciones y punto de extensión](editions.md) · [Calidad y decisiones](decisions.md)
