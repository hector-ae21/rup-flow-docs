---
title: Temas
description: Las ocho paletas de rup-flow Pro, cómo sobrescribir colores y fuentes, y por qué el código fuente de los diagramas nunca lleva colores.
edition: pro
since: "1.0"
---

# Temas

El código fuente de los diagramas nunca lleva colores. Pro aplica el aspecto al dibujar,
así que las fuentes se mantienen limpias y un solo cambio renueva el estilo de todo.
Cambiar de paleta vuelve a dibujar todos los diagramas en el siguiente `render`.

## Las paletas { #the-palettes }

| Preajuste | Carácter |
| --- | --- |
| `default` | Gris azulado neutro sobre blanco; seguro para cualquier documento |
| `ocean` | Azules y verdes azulados |
| `forest` | Verdes, sereno y de bajo contraste |
| `sunset` | Naranjas y rojos cálidos |
| `grape` | Morados |
| `mono` | Escala de grises; se imprime bien en blanco y negro |
| `dark` | Fondo oscuro, líneas claras |
| `high-contrast` | Negro sobre blanco y amarillo, para accesibilidad |

<div class="rup-gallery" markdown>

<figure markdown>
![Modelo de dominio en la paleta default](../../assets/gallery/themes/default.svg){ loading=lazy }
<figcaption>default</figcaption>
</figure>

<figure markdown>
![Modelo de dominio en la paleta ocean](../../assets/gallery/themes/ocean.svg){ loading=lazy }
<figcaption>ocean</figcaption>
</figure>

<figure markdown>
![Modelo de dominio en la paleta forest](../../assets/gallery/themes/forest.svg){ loading=lazy }
<figcaption>forest</figcaption>
</figure>

<figure markdown>
![Modelo de dominio en la paleta sunset](../../assets/gallery/themes/sunset.svg){ loading=lazy }
<figcaption>sunset</figcaption>
</figure>

<figure markdown>
![Modelo de dominio en la paleta grape](../../assets/gallery/themes/grape.svg){ loading=lazy }
<figcaption>grape</figcaption>
</figure>

<figure markdown>
![Modelo de dominio en la paleta mono](../../assets/gallery/themes/mono.svg){ loading=lazy }
<figcaption>mono</figcaption>
</figure>

<figure markdown>
![Modelo de dominio en la paleta dark](../../assets/gallery/themes/dark.svg){ loading=lazy }
<figcaption>dark</figcaption>
</figure>

<figure markdown>
![Modelo de dominio en la paleta high-contrast](../../assets/gallery/themes/high-contrast.svg){ loading=lazy }
<figcaption>high-contrast</figcaption>
</figure>

</div>

## Elegir un tema { #choosing }

```console
RUP themes
RUP render --theme ocean
```

O en `rup.config.json`:

```json
{ "theme": { "preset": "ocean" } }
```

## Tus propios colores { #your-own-colors }

Sobrescribe colores sueltos sobre un preajuste, en la configuración o con un flag:

| Color | Qué pinta |
| --- | --- |
| `background` | La página del diagrama |
| `text` | El texto |
| `line` | Las líneas y flechas |
| `border` | Los bordes de las cajas |
| `primary` | Las cajas |
| `secondary` | Los grupos y paquetes |
| `accent` | Los resaltados |
| `note` | Las notas |
| `levels` | Exactamente cuatro colores, uno por nivel del modelo de dominio |

```json
{ "theme": { "preset": "ocean", "colors": { "accent": "#0A7A5A" } } }
```

```console
RUP render --theme ocean --color-accent "#0A7A5A"
```

Los colores deben ser `#RRGGBB`; un valor erróneo o un número incorrecto de `levels`
detiene el renderizado con un mensaje.

## Fuentes y forma { #fonts-and-shape }

| Ajuste | Flag | Valor por defecto |
| --- | --- | --- |
| `theme.font` | `--font` | Una pila sans-serif |
| `theme.fontSize` | `--font-size` | `14` |
| `theme.roundCorner` | ninguno | `6` |

## Reglas para el código fuente { #rules-for-sources }

- Nunca escribas en un diagrama colores, líneas de color `skinparam`, bloques init ni
  colores `classDef` para darle estilo: eso anula la paleta.
- En el modelo de dominio, cada paquete de nivel se etiqueta de `<<level1>>` a `<<level4>>`
  en PlantUML (`:::level1` en Mermaid) y el renderizador lo colorea a partir de `levels`.
- Los estereotipos como `<<boundary>>`, `<<control>>` y `<<entity>>` son contenido y se
  quedan.
- Los wireframes son diseños salt de PlantUML y no se les aplica tema.

## Relacionado { #related }

[Mermaid y vistas PNG](mermaid.md) · [El explorador interactivo](explorer.md) ·
[Configuración](../configuration/index.md)
