---
title: De código a RUP
description: Cómo documenta rup-flow Pro una base de código existente, con cada afirmación respaldada por una ubicación en el código.
edition: pro
since: "1.0"
---

# De código a RUP

Indica al agente una base de código y pídele su documentación. Pro escribe el mismo conjunto
de documentación que para un sistema nuevo, pero cada afirmación describe lo que el código
**hace**, marcada como *observed* y citada como `path:line`. Los artefactos llevan
`origin: code` y `sourceOfTruth: code`.

```text title="Prompt"
Use rup-flow-pro to reverse engineer src/ into docs/rup, in English.
```

## El procedimiento { #the-procedure }

1. **Inventario.** `RUP scan --code-root <dir> --write` enumera los manifiestos, los puntos de
   entrada, las entidades, los servicios, la persistencia, los contratos y los tests, para que
   el agente parta de hechos.
2. **Stack y arquitectura.** Se identifican a partir de los manifiestos y de la disposición de
   las carpetas y se registran en el documento de configuración del proyecto.
3. **Modelo de dominio.** Primero la persistencia (esquema, migraciones, modelos del ORM) y
   después las clases de entidad. Una entidad por concepto de negocio, no por tabla: las
   tablas de unión y las técnicas son entidades de apoyo o se omiten con una nota.
4. **Niveles.** El agente pregunta por el objetivo del proyecto, o lo deduce del README y de
   los puntos de entrada y lo marca como *assumed*, y después asigna los niveles.
5. **Casos de uso.** Derivados de los puntos de entrada: cada ruta, manejador de comando,
   tarea, consumidor de mensajes o comando de la CLI que consigue un objetivo del usuario. Los
   endpoints técnicos que sirven a un mismo objetivo se convierten en un solo caso de uso.
6. **Especificación.** El agente sigue el camino en el código de cada caso de uso: validación,
   bifurcaciones, errores, efectos secundarios. El diagrama de estados solo muestra el
   comportamiento encontrado en el código. Una rama que no se puede entender es una pregunta
   abierta, no una suposición.
7. **Análisis y diseño.** Las clases, las secuencias, el modelo de datos y el despliegue se
   dibujan a partir del grafo de llamadas real, la configuración y los ficheros de despliegue
   (Dockerfile, compose, CI, infraestructura como código).
8. **Mapa de código y trazabilidad.** Cada elemento del modelo recibe su ubicación; se
   rellena la columna `code` de la tabla de trazabilidad.
9. **Tests.** Los tests existentes rellenan la columna `test`; los casos de uso sin tests son
   huecos.
10. **Renderizar, comprobar, revisar.**

## Reglas que sigue el agente { #rules-the-agent-follows }

- Escribe el comportamiento, no la intención. La intención que el código no revela, como por
  qué existe una regla, es una pregunta.
- El código muerto, los TODO y el comportamiento incoherente son hallazgos de la auditoría, no
  correcciones silenciosas en el modelo.
- Cita `path:line` en lugar de pegar código.
- Lee los ficheros enteros antes de describirlos; nunca describe solo a partir de los nombres.
- En bases de código grandes trabaja módulo a módulo y mantiene una lista de cobertura de lo
  que se ha leído y lo que no.

## Qué obtienes al final { #what-you-get-at-the-end }

Los ficheros creados, las entidades y los casos de uso encontrados, las partes no cubiertas y
las preguntas abiertas. Las afirmaciones que no ha podido respaldar nunca se presentan como
hechos.

## Relacionado { #related }

[Sincronización y auditoría](sync-and-audit.md) · [De RUP a código](rup-to-code.md) ·
[Marcas de procedencia](../reference/provenance.md)
