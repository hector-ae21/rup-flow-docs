---
title: Calidad y decisiones
description: Las cualidades que protege el diseño de rup-flow y las decisiones que hay detrás, con sus motivos y las alternativas descartadas.
---

# Calidad y decisiones

## Cualidades { #qualities }

| Cualidad | Cómo se protege |
| --- | --- |
| Portabilidad | La skill sigue el formato abierto Agent Skills; los adaptadores aíslan cada agente; la CLI solo necesita Node.js |
| Honestidad | Las marcas de procedencia, la regla contra inventar contenido, las preguntas abiertas y una CLI que rechaza lo que la edición no tiene |
| Repetibilidad | Los comandos omiten lo que ya existe, derivan los índices de las fichas y registran el estado del renderizado |
| Seguridad | Solo se escribe dentro de las carpetas elegidas; renderizado local y aislado; ninguna llamada de red propia |
| Mantenibilidad | Un único motivo de cambio por módulo; un catálogo y una validación que impiden que las ediciones se desvíen |
| Compatibilidad | Una sola CLI y una sola estructura de skill para ambas ediciones, así que un proyecto pasa de la gratuita a Pro sin renombrar nada |

## Decisiones { #decisions }

Cada decisión indica el contexto, la elección y su coste.

### D-01 Una skill más una CLI, no solo una skill { #d-01-a-skill-plus-a-cli-not-a-skill-alone }

**Contexto.** Un agente escribe buena prosa y mal código repetitivo: renumera
identificadores, se olvida de actualizar un índice, dibuja diagramas que no puede ver.
**Decisión.** El trabajo mecánico es código determinista tras una línea de comandos; el
criterio sigue siendo del agente.
**Coste.** El agente tiene que poder ejecutar un comando; un agente que no puede escribe los
documentos sin renderizar ni comprobar y debe decirlo.

### D-02 Sin dependencias en ejecución { #d-02-no-runtime-dependencies }

**Contexto.** La skill se descomprime en cualquier carpeta de cualquier máquina.
**Decisión.** La CLI usa solo la biblioteca estándar de Node.js.
**Coste.** Las pequeñas utilidades se escriben en el proyecto en lugar de importarse.

### D-03 PlantUML en un contenedor local, no en un servicio alojado { #d-03-plantuml-in-a-local-container-not-a-hosted-service }

**Contexto.** Los diagramas describen sistemas privados.
**Decisión.** El renderizado va a un contenedor en la interfaz de loopback, con un perfil
aislado.
**Coste.** Hace falta Docker para dibujar; sin él, los fuentes se escriben igualmente y se
pueden dibujar más tarde.

### D-04 Una CLI, dos ediciones, elegidas por un fichero { #d-04-one-cli-two-editions-selected-by-a-file }

**Contexto.** Bifurcar el código para una edición de pago duplica cada corrección.
**Decisión.** La CLI gratuita carga una extensión cuando encuentra `scripts/pro/index.mjs`;
el paquete Pro es la skill gratuita con una capa superpuesta.
**Coste.** El árbol gratuito debe exponer puntos de extensión limpios y mantenerse sin código
de Pro, algo que impone la validación.

### D-05 Rechazar, no degradar { #d-05-refuse-do-not-degrade }

**Contexto.** Una edición gratuita que produjera sin avisar una versión más pobre de un
artefacto Pro induciría a error.
**Decisión.** Cualquier cosa fuera de la edición se detiene con un mensaje que nombra Pro, o
se cuenta y se enumera; la skill le dice al agente que no la improvise.
**Coste.** Algunas peticiones terminan antes de lo que espera el usuario, que es justo lo que
se busca.

### D-06 Carpetas numeradas que nunca cambian { #d-06-numbered-folders-that-never-change }

**Contexto.** Los usuarios pasan de la edición gratuita a Pro.
**Decisión.** Ambas ediciones usan las mismas carpetas de disciplina; Pro rellena las demás.
**Coste.** El árbol gratuito muestra carpetas que Pro usa y que la edición gratuita deja
vacías o ausentes.

### D-07 Los diagramas claro y oscuro son dos ficheros { #d-07-light-and-dark-diagrams-are-two-files }

**Contexto.** Un único SVG no puede leerse bien a la vez en una página blanca y en una
oscura.
**Decisión.** Los diagramas de la documentación se dibujan dos veces a partir de un mismo
fuente con dos paletas, y la página muestra el que corresponde a su tema.
**Coste.** El doble de ficheros, que la construcción comprueba por parejas.

### D-08 Ficheros de instrucciones para agentes sin skills { #d-08-instruction-files-for-agents-without-skills }

**Contexto.** Muchos agentes leen un fichero de reglas en lugar de Agent Skills.
**Decisión.** Un comando escribe un bloque pequeño y delimitado en el fichero que lee cada
herramienta y sustituye solo ese bloque.
**Coste.** La lista de destinos sigue las convenciones de cada herramienta y necesita
mantenimiento.

## Relacionado { #related }

[Estructura](structure.md) · [Entrega y ramas](delivery.md)
