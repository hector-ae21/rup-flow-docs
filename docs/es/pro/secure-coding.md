---
title: Diseño modular y código seguro
description: Las reglas que rup-flow Pro aplica a cada caso de uso que genera, para que el código sea modular, seguro por defecto y revisable.
edition: pro
since: "1.1"
---

# Diseño modular y código seguro

Pro aplica dos referencias a cada ejecución de [De RUP a código](rup-to-code.md), sea cual
sea el stack: `modular-design.md` y `secure-coding.md`. Cada
[paquete de framework](packs.md) explica cómo las cumple su framework, en sus secciones
`Modules` y `Security`. No son opciones: el código generado que las incumple es un defecto
para el [revisor de seguridad](subagents.md).

## Diseño modular { #modular-design }

Los modelos deciden los módulos:

| Modelo | Decisión sobre los módulos |
| --- | --- |
| Paquete de casos de uso | Un módulo (feature, crate, paquete, app) por paquete |
| Entidad de nivel 1 y lo que compone | Solo un módulo es su propietario y la escribe |
| Relación entre entidades de dos módulos | Referencia por identificador, nunca un objeto compartido |
| Caso de uso que incluye un caso de uso de otro paquete | Llama a los casos de uso públicos de ese módulo, nunca a su interior |

Reglas:

1. **Un propietario por tabla.** Los demás módulos leen a través de los casos de uso públicos del propietario.
2. **Superficie pública explícita.** Todo lo que no se exporta es privado y puede cambiar.
3. **Las dependencias apuntan en un solo sentido**, siguiendo la clasificación del dominio.
   El código compartido no depende de ningún módulo.
4. **Sin ciclos.** Un ciclo se rompe moviendo el concepto, mediante un evento o fusionando
   los módulos, y se registra como una decisión.
5. **Configuración en el borde.** Los módulos reciben sus colaboradores; nunca leen el
   entorno ni abren conexiones por sí mismos.
6. **Ninguna abstracción sin un segundo uso**: la interfaz store existe porque los tests
   usan un doble.

El diagrama de componentes es la referencia: una dependencia en el código que el diagrama
no muestra es una desviación.

## Código seguro { #secure-coding }

La base es el OWASP Top 10 y el nivel 2 de ASVS. Cada elemento del modelo se corresponde
con un control:

| Modelo | Control |
| --- | --- |
| Actor de un caso de uso | Identidad autenticada con un rol; cada caso de uso indica qué actores pueden ejecutarlo |
| Precondición | Validación en el servidor; rechazar, nunca corregir en silencio |
| Regla sobre quién puede actuar | Comprobación de autorización en el caso de uso, con un test |
| Entidad cargada por identificador | Comprobación de propiedad o de inquilino |
| Campo de un wireframe | Lista de permitidos en el contrato de la petición: tipo, longitud, rango, formato |
| Requisito de seguridad o privacidad | Un control y un test, o una pregunta abierta |

Las quince reglas cubren la autenticación por defecto, la validación de entradas, la
inyección, la asignación masiva, las respuestas explícitas, los errores que no filtran
información, las credenciales y claves, las sesiones y tokens, el transporte y las
cabeceras, los límites de peticiones y la idempotencia, la concurrencia sobre cantidades
compartidas, los ficheros, el registro y la auditoría, los datos personales y la cadena de
suministro (lockfiles y la auditoría de dependencias del stack).

La información que falta nunca concede acceso: quién puede ejecutar un caso de uso, o
cuánto tiempo se conservan los datos personales, pasa a ser una pregunta abierta.

## Cómo se ve en el código generado { #how-it-shows-in-the-generated-code }

- Toda ruta necesita autenticación salvo que la ficha la declare pública.
- El propietario de un registro es el usuario autenticado, nunca un campo del cuerpo.
- Una petición con un campo que el contrato no enumera se rechaza.
- El registro de otro actor responde 404, no 403, para no revelar que existe.
- Los conflictos de unicidad responden 409 sin la restricción, el SQL ni los valores.
- Cada regla de autorización tiene un test para el actor permitido, para otro actor y para
  un solicitante anónimo.
- El paso "antes de dar por terminado" ejecuta la auditoría de dependencias del stack, por
  ejemplo `npm audit`, `cargo audit`, `pip-audit`, `govulncheck` o `composer audit`.

## Relacionado { #related }

[Paquetes de framework y guías de ORM](packs.md) · [Subagentes](subagents.md) ·
[De RUP a código](rup-to-code.md)
