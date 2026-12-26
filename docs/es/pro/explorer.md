---
title: El explorador interactivo
description: Una página autocontenida para recorrer, buscar y rastrear todos los diagramas de un proyecto, con vista general, seguimiento de relaciones y exportaciones.
edition: pro
since: "1.0"
---

# El explorador interactivo

`RUP explore`, o `RUP render --outputs svg,html`, escribe `explorer.html` en el directorio
de documentación: un solo fichero con todos los diagramas renderizados del proyecto y los
documentos que los acompañan. No necesita servidor ni carga nada de la red, así que se abre
desde el sistema de ficheros y se puede adjuntar a un correo o a un ticket.

## Vista general { #overview }

Se abre en una vista general: una miniatura de cada diagrama, agrupadas por disciplina o
por caso de uso. La búsqueda filtra la cuadrícula; un clic abre el diagrama.

<div class="site-diagram site-diagram--fit" role="region" aria-label="La vista general del explorador con una miniatura de cada diagrama" tabindex="0" markdown>

![La vista general del explorador: miniaturas agrupadas por disciplina](../../assets/explorer/overview-light.png#only-light){ loading=lazy }
![La vista general del explorador: miniaturas agrupadas por disciplina](../../assets/explorer/overview-dark.png#only-dark){ loading=lazy }

</div>

## Rastrea relaciones { #trace-relations }

Haz clic en un elemento para resaltar aquello con lo que está conectado y atenuar el resto.
Elige en el panel hasta dónde llegar, relaciones directas o todo lo alcanzable; el panel
también enumera los elementos relacionados y salta a cada uno.

<div class="site-diagram site-diagram--fit" role="region" aria-label="El explorador rastreando las relaciones de la entidad Order" tabindex="0" markdown>

![El explorador rastreando las relaciones directas de Order](../../assets/explorer/trace-light.png#only-light){ loading=lazy }
![El explorador rastreando las relaciones directas de Order](../../assets/explorer/trace-dark.png#only-dark){ loading=lazy }

</div>

## Qué más hace { #what-else-it-does }

| Función | Detalle |
| --- | --- |
| Ajustar a la ventana | Cada diagrama se abre ajustado y centrado; `f` ajusta, `w` ajusta al ancho, `0` es el tamaño real |
| Desplazamiento y zoom | Arrastra para desplazarte y usa la rueda para hacer zoom, con el nivel de zoom en pantalla |
| Búsqueda global | Busca en el texto de todos los diagramas; los resultados se cuentan por diagrama |
| Buscar en el diagrama | Resalta las coincidencias y atenúa el resto |
| Agrupación | Por disciplina o por caso de uso |
| Diagramas hermanos | Unos botones saltan entre los diagramas del mismo caso de uso o sección |
| Código fuente | El código PlantUML o Mermaid del diagrama, con un botón para copiarlo |
| Documento | La ficha Markdown que acompaña al diagrama, con enlaces que abren otros documentos y diagramas dentro del explorador |
| Exportación | El diagrama actual como SVG o como PNG a 2x |
| Enlaces directos | Copia un enlace a la vista exacta: diagrama, pestaña, elemento seleccionado, búsqueda y modo |
| Claro y oscuro | Sigue el modo del sistema y recuerda tu elección; los diagramas se quedan sobre una hoja blanca en ambos |
| Pantalla completa e impresión | Botón de pantalla completa; al imprimir se oculta la interfaz |

## Teclado { #keyboard }

| Tecla | Acción |
| --- | --- |
| `/` | Buscar en todos los diagramas |
| `h` | Vista general |
| `j` `→` / `k` `←` | Diagrama siguiente y anterior |
| `f` `w` `0` | Ajustar, ajustar al ancho, tamaño real |
| `+` `-` | Zoom |
| `1` `2` `3` | Diagrama, código fuente, documento |
| `d` | Página oscura |
| `Esc` | Borrar la selección, la búsqueda y la ayuda |
| `?` | Mostrar los atajos |

## Seguridad { #safety }

La página tiene una política de seguridad de contenido que bloquea toda carga externa. Los
diagramas y los documentos se insertan como nodos, nunca como HTML en bruto, así que un
documento no puede ejecutar scripts.

## Relacionado { #related }

[Temas](themes.md) · [Mermaid y vistas PNG](mermaid.md)
