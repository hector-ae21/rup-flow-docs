---
title: Comportamiento en ejecución
description: Qué ocurre, paso a paso, cuando el agente añade un caso de uso, renderiza los diagramas y arranca la CLI.
---

# Comportamiento en ejecución

Tres escenarios muestran cómo cooperan las piezas. Cada uno es una regla en la que puedes
confiar.

## Añadir un caso de uso { #adding-a-use-case }

<div class="site-diagram" role="region" aria-label="Secuencia UML desplazable de cómo se añade un caso de uso" tabindex="0" markdown>

![Secuencia: la persona pide un caso de uso, el agente ejecuta new use-case, la CLI elige el siguiente identificador, escribe los ficheros que faltan y actualiza el índice, el agente rellena la ficha, ejecuta check e informa de lo que ha hecho](../../assets/diagrams/light/new-use-case.svg#only-light)
![Secuencia: la persona pide un caso de uso, el agente ejecuta new use-case, la CLI elige el siguiente identificador, escribe los ficheros que faltan y actualiza el índice, el agente rellena la ficha, ejecuta check e informa de lo que ha hecho](../../assets/diagrams/dark/new-use-case.svg#only-dark)

</div>

1. La persona describe el caso de uso en lenguaje corriente.
2. El agente ejecuta `new use-case` con lo que sabe: actor, paquete, objetivo.
3. La CLI elige el siguiente identificador libre leyendo las fichas existentes, escribe solo
   los ficheros que todavía no existen y regenera el índice a partir de las fichas.
4. El agente rellena la ficha a partir de lo que ha dicho la persona. Todo lo que la persona
   no haya dicho se convierte en una pregunta abierta.
5. El agente ejecuta `check` e informa de los ficheros, de las preguntas abiertas y de lo que
   no se ha comprobado.

De aquí se siguen dos propiedades. Ejecutar el comando dos veces nunca sobrescribe el
trabajo, porque los ficheros existentes se omiten. Y el índice siempre se deriva de las
fichas, nunca se edita a mano.

## Renderizar diagramas { #rendering-diagrams }

<div class="site-diagram" role="region" aria-label="Secuencia UML desplazable del renderizado de diagramas" tabindex="0" markdown>

![Secuencia: la CLI busca todos los fuentes, envía al servidor PlantUML cada uno que no esté al día, escribe el SVG junto al fuente si va bien y anota el diagrama como fallido si hay un error; después registra el estado del renderizado y sale con código 1 si algo ha fallado](../../assets/diagrams/light/render.svg#only-light)
![Secuencia: la CLI busca todos los fuentes, envía al servidor PlantUML cada uno que no esté al día, escribe el SVG junto al fuente si va bien y anota el diagrama como fallido si hay un error; después registra el estado del renderizado y sale con código 1 si algo ha fallado](../../assets/diagrams/dark/render.svg#only-dark)

</div>

- Un diagrama está al día cuando su SVG es más reciente que su fuente; `--force` lo vuelve a
  dibujar todo, y un cambio de paleta lo hace automáticamente.
- El fallo de un diagrama nunca detiene a los demás. El informe enumera lo que se ha
  dibujado, lo que se ha omitido y lo que ha fallado, y el código de salida es `1` cuando
  algo ha fallado.
- El SVG se escribe en un fichero temporal y después se mueve a su sitio, así que una
  ejecución interrumpida nunca deja media imagen.

## Arrancar la CLI { #starting-the-cli }

<div class="site-diagram" role="region" aria-label="Actividad UML desplazable de cómo elige la CLI su edición" tabindex="0" markdown>

![Actividad: la CLI arranca y comprueba si existe la entrada de Pro; si existe, carga la extensión Pro; si no, es la edición gratuita y se detiene con un aviso de Pro cuando el comando o la opción necesitan Pro; en ambos casos escribe el informe](../../assets/diagrams/light/edition-loading.svg#only-light)
![Actividad: la CLI arranca y comprueba si existe la entrada de Pro; si existe, carga la extensión Pro; si no, es la edición gratuita y se detiene con un aviso de Pro cuando el comando o la opción necesitan Pro; en ambos casos escribe el informe](../../assets/diagrams/dark/edition-loading.svg#only-dark)

</div>

La edición se decide una sola vez, al arrancar, en función de un fichero. Un comando que
necesita Pro nunca se ejecuta a medias en la edición gratuita: se detiene antes de hacer
nada y dice qué parte falta.

## El informe { #the-report }

Todos los comandos terminan con un informe: un título y después valores con su nombre y
listas. Todos los comandos usan la misma forma, así que un agente puede leer cualquiera de
ellos de la misma manera.

## Relacionado { #related }

[Estructura](structure.md) · [Ediciones y punto de extensión](editions.md)
