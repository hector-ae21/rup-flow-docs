---
title: Versiones de Pro y compatibilidad
description: El registro de cambios de Pro, qué versión gratuita contiene cada versión de Pro y cómo indican estas páginas desde qué versión de Pro se aplican.
edition: pro
since: "1.0"
---

# Versiones de Pro y compatibilidad

rup-flow Pro tiene su propia versión. Cada paquete Pro contiene una copia completa de la
skill gratuita e indica cuál:

```console
RUP version
rup-flow Pro 1.2.0 (built on rup-flow free 1.0.1)
```

## Compatibilidad { #compatibility }

| Pro | Contiene la gratuita | Línea de documentación |
| --- | --- | --- |
| 1.2.0 | 1.0.1 | 1.0 |
| 1.1.0 | 1.0.1 | 1.0 |
| 1.0.1 | 1.0.1 | 1.0 |
| 1.0.0 | 1.0.0 | 1.0 |

La línea de documentación es el `MAJOR.MINOR` de la edición gratuita; una versión de Pro se
documenta en la línea de la versión gratuita que contiene. Las páginas y filas marcadas con
<span class="rup-pro-tag">Pro</span> llevan una versión `since` cuando una capacidad llegó
después de Pro 1.0.

## Registro de cambios de Pro { #pro-changelog }

### 1.2.0

Construida sobre rup-flow free 1.0.1.

- Contenido adicional en el paquete Pro. No cambia ningún comportamiento documentado en este sitio.

### 1.1.0

Construida sobre rup-flow free 1.0.1.

- Un stack es ahora un paquete de framework más una guía de ORM, elegidos en `CATALOG.md`.
  Diez paquetes de framework en siete lenguajes: `nestjs`, `express`, `fastify`, `axum`,
  `fastapi`, `django`, `spring-boot`, `aspnet-core`, `gin` y `laravel`. Trece guías de ORM
  y acceso a datos: `prisma`, `typeorm`, `sequelize`, `drizzle`, `sqlx`, `seaorm`,
  `diesel`, `sqlalchemy`, `django-orm`, `jpa-hibernate`, `ef-core`, `sqlc` y `eloquent`.
  Cada plantilla se probó construyendo y probando un ejemplo contra PostgreSQL. Consulta
  [Paquetes de framework y guías de ORM](packs.md).
- Reglas de [Diseño modular y código seguro](secure-coding.md) aplicadas a cada caso de
  uso: autenticación por defecto, comprobaciones de propiedad, contratos estrictos, una
  única traducción de errores y tests de extremo a extremo para 400, 401, 404, 409 y 422.
- Doce nuevas [bibliotecas de dominio](domain-libraries.md), y una sección de aspectos no
  funcionales en todas las bibliotecas.
- Tres nuevos [subagentes](subagents.md): `rup-coder`, `rup-security-reviewer` y
  `rup-scanner`; cada subagente declara su modelo. `rup-architect` ya no genera código.
- `nestjs-prisma` se conserva como alias. El paquete `nestjs` apunta a NestJS 12 y la guía
  `prisma` apunta a Prisma 7. La plantilla de DTO ya no acepta el identificador del
  propietario en el cuerpo de la petición.

### 1.0.1

Construida sobre rup-flow free 1.0.1.

- `init` crea la raíz del proyecto cuando no existe, en lugar de fallar con una traza de pila.

### 1.0.0

Primera versión de rup-flow Pro, construida sobre rup-flow free 1.0.0.

- El conjunto de documentación completo: modelo de dominio clasificado por importancia,
  ciclos de vida de las entidades, diagramas de casos de uso (general y por actor),
  wireframes, colaboraciones de análisis, clases de diseño, secuencias, modelo de datos,
  componentes, despliegue, fichas de implementación, mapa de código, perfil del proyecto,
  trazabilidad, auditoría y registros de decisiones.
- De código a RUP con `scan`, de RUP a código con enlaces de trazabilidad, detección de
  desviaciones y la auditoría.
- Ocho paletas, colores y fuentes personalizados, Mermaid, vistas PNG y el explorador
  interactivo con su vista general, seguimiento de relaciones y exportaciones.
- Los subagentes `rup-architect` y `rup-reviewer`.
- El paquete de framework `nestjs-prisma` y la biblioteca de dominio `lms`.
- Un proyecto de ejemplo completo.
- El comando `version`, que informa de la versión de Pro y de la versión gratuita que contiene.

## Cómo se identifican las versiones { #how-releases-are-identified }

| Edición | Etiqueta de Git | Paquete |
| --- | --- | --- |
| Free | `vMAJOR.MINOR.PATCH` | `rup-flow-free-<version>.zip` |
| Pro | `pro-vMAJOR.MINOR.PATCH` | `rup-flow-pro-<version>.zip` |

La versión del nombre del fichero es la versión que imprime `RUP version`, y la de los
metadatos de `SKILL.md`.

## Relacionado { #related }

[Versionado y URL](../releases/versioning.md) · [Actualizar rup-flow](../releases/updating.md)
