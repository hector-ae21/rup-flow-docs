---
title: De RUP a código
description: Cómo genera rup-flow Pro código y tests a partir de modelos revisados, con enlaces de trazabilidad a los requisitos.
edition: pro
since: "1.0"
---

# De RUP a código

A partir de modelos revisados, Pro genera código y tests que siguen las convenciones de tu
base de código, con un enlace desde cada clase o manejador al requisito y al caso de uso que
implementa.

```text title="Prompt"
Use rup-flow-pro to implement UC-001 from the design.
```

## Condiciones previas { #preconditions }

- Los casos de uso que se van a implementar están al menos en `reviewed`. Los borradores se
  enumeran y el agente pregunta antes de generar a partir de ellos.
- `targetStack` está definido en la configuración. Si está vacío, el agente pregunta por el
  lenguaje, el framework, la persistencia y las pruebas, y guarda las respuestas.
- La salida va a `codeRoot`, salvo que indiques otra ruta; no se escribe nada fuera del
  proyecto.
- Las cuestiones bloqueantes de las preguntas abiertas que afectan a un caso de uso detienen
  la generación de ese caso de uso.

## Cómo se convierte un modelo en código { #how-a-model-becomes-code }

| Elemento del modelo | Elemento de código |
| --- | --- |
| Entidad de dominio o clase de diseño | Tipo o clase con el mismo nombre; atributos del diccionario |
| Relación con multiplicidad | Referencia o colección tipada; clave foránea en la persistencia |
| Regla de negocio `RN-xxx` | Validación o método de dominio, con un test por regla |
| Caso de uso `UC-xxx` | Un servicio de aplicación o manejador con el nombre del caso de uso |
| `<<boundary>>` | Controlador, ruta o pantalla |
| `<<control>>` y secuencia | Servicio de aplicación que orquesta los pasos en el orden de la secuencia |
| Interfaz de repositorio | Interfaz en el dominio o la aplicación, implementación en la persistencia |
| Tabla del modelo de datos | Migración y mapeo |
| Estados de la especificación | Ramas y resultados de error del manejador |
| Campos del wireframe | Contrato de petición y respuesta y campos del formulario |
| Despliegue | Dockerfile, compose o manifiestos |

Un [paquete de framework y una guía de ORM](packs.md) que coincidan con tu configuración
afinan esta correspondencia para ese stack. Cada ejecución aplica las reglas de
[diseño modular y código seguro](secure-coding.md): autenticación por defecto, comprobaciones
de propiedad, contratos estrictos y un único sitio que traduce los errores a HTTP.

## La ejecución { #the-run }

1. El agente enumera los ficheros que va a crear o cambiar por cada caso de uso y muestra el
   plan antes de escribir cuando son más de unos cinco.
2. Crea los tipos y la persistencia a partir del modelo de datos del diseño.
3. Implementa cada caso de uso siguiendo su secuencia paso a paso, incluidos los caminos de
   fallo de la especificación.
4. Genera tests: uno por cada flujo principal, por cada flujo alternativo y por cada regla de
   negocio. Los nombres de los tests citan el identificador del flujo o de la regla.
5. Añade el enlace de trazabilidad en el comentario de documentación de cada clase o
   manejador:

    ```text
    /** Creates an order. @rup UC-001 RF-001 */
    ```

    La etiqueta es `traceTag` en la configuración, `@rup` por defecto.
6. Ejecuta la compilación, los tests y los linters de tu proyecto e informa de los resultados
   tal como son.
7. Actualiza el mapa de código y las columnas `code` y `test` de la tabla de trazabilidad. Un
   artefacto que se ha cambiado a propósito en el código pasa a `sourceOfTruth: code`, o se
   corrige el modelo; nunca se dejan divergentes.

## Reglas que sigue el agente { #rules-the-agent-follows }

- Las convenciones que ya hay en la base de código tienen prioridad sobre las genéricas.
- Una decisión que el modelo no contiene detiene la generación: el agente registra una
  pregunta y propone opciones.
- No se genera nada más allá de los casos de uso pedidos.
- El código que no se haya podido compilar o probar en el entorno se declara como no
  verificado.

## Relacionado { #related }

[De código a RUP](code-to-rup.md) · [Sincronización y auditoría](sync-and-audit.md) ·
[Paquetes de framework y guías de ORM](packs.md) · [Subagentes](subagents.md)
