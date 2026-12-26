---
title: Paquetes de framework y guías de ORM
description: Cómo convierte rup-flow Pro los modelos revisados en código para diez frameworks en siete lenguajes, con trece guías de ORM, y cómo se prueba cada paquete.
edition: pro
since: "1.0"
---

# Paquetes de framework y guías de ORM

Un stack fija cómo los modelos revisados se convierten en código: estructura de carpetas,
módulos, nombres, seguridad, gestión de errores, correspondencia de persistencia y patrones
de test. Desde Pro 1.1 un stack son dos piezas que se combinan libremente:

- un **paquete de framework** (`packs/<framework>/PACK.md`), para el framework HTTP y la
  estructura de la aplicación;
- una **guía de ORM** (`orms/<orm>/ORM.md`), para la correspondencia del modelo de datos,
  las migraciones, las transacciones y las consultas seguras.

El agente lee `CATALOG.md`, una tabla generada con la construcción de Pro, elige el paquete
cuyo `matches` contiene `targetStack.framework` y la guía que coincide con
`targetStack.persistence`, y abre solo esos dos ficheros. Tienen prioridad sobre la
correspondencia genérica de [De RUP a código](rup-to-code.md); las convenciones que ya
existan en tu código tienen prioridad sobre ambos, y la diferencia se registra como una
decisión.

```json title="rup.config.json"
"targetStack": { "language": "typescript", "framework": "nestjs", "persistence": "prisma", "testing": "jest" }
```

## Incluidos { #included }

### Paquetes de framework { #framework-packs }

| Paquete | Lenguaje | Guías de ORM con las que funciona | Probado con |
| --- | --- | --- | --- |
| `nestjs` | TypeScript | `prisma`, `typeorm`, `sequelize`, `drizzle` | NestJS 12, TypeScript 6 |
| `express` | TypeScript | `prisma`, `typeorm`, `sequelize`, `drizzle` | Express 5 |
| `fastify` | TypeScript | `prisma`, `typeorm`, `sequelize`, `drizzle` | Fastify 5 con el proveedor de tipos de zod |
| `axum` | Rust | `sqlx`, `seaorm`, `diesel` | Axum 0.8 |
| `fastapi` | Python | `sqlalchemy` | FastAPI 0.163, Pydantic 2 |
| `django` | Python | `django-orm` | Django 6.1, Django REST framework 3.18 |
| `spring-boot` | Java | `jpa-hibernate` | Spring Boot 4.1, Java 25 |
| `aspnet-core` | C# | `ef-core` | API mínimas de .NET 10 LTS |
| `gin` | Go | `sqlc` | Go 1.27, Gin 1.12 |
| `laravel` | PHP | `eloquent` | Laravel 13, PHP 8.4 |

### Guías de ORM y acceso a datos { #orm-and-data-access-guides }

| Guía | Lenguaje | Migraciones y comprobación de desviación |
| --- | --- | --- |
| `prisma` | TypeScript | migrate de Prisma 7, `migrate diff` contra la base de datos |
| `typeorm` | TypeScript | Migraciones de TypeORM 1.x generadas a partir de las entidades, `--check` |
| `sequelize` | TypeScript | Migraciones de sequelize-cli, deshacer y rehacer |
| `drizzle` | TypeScript | generate y migrate de drizzle-kit, `check` |
| `sqlx` | Rust | Migraciones de sqlx, `sqlx prepare --check` |
| `seaorm` | Rust | sea-orm-migration, up, down y up |
| `diesel` | Rust | Migraciones de Diesel 2.4, `redo`, `print-schema` |
| `sqlalchemy` | Python | Autogeneración de Alembic, `alembic check`, downgrade y upgrade |
| `django-orm` | Python | `makemigrations --check`, migrar a cero y volver |
| `jpa-hibernate` | Java | Flyway, `ddl-auto=validate` de Hibernate en el arranque |
| `ef-core` | C# | `dotnet ef migrations has-pending-model-changes`, actualizar a 0 y volver |
| `sqlc` | Go | Migraciones de goose; `vet`, `generate` y `diff` de sqlc |
| `eloquent` | PHP | Migraciones de Laravel, rollback y migrate |

El antiguo paquete `nestjs-prisma` se conserva como alias de `nestjs` más `prisma`.

## Qué tiene cada caso de uso generado { #what-every-generated-use-case-has }

Sea cual sea el stack, los paquetes generan la misma forma, así que quien revisa encuentra
lo mismo en todos los lenguajes:

- **Casos de uso independientes del framework**: funciones o clases sencillas que trabajan
  contra una pequeña interfaz *store* con exactamente las operaciones que necesitan. El
  repositorio de la guía de ORM la implementa; los tests unitarios usan un doble en memoria.
- **Contratos estrictos**: los campos de la petición se validan con los límites de los
  wireframes, y **los campos desconocidos se rechazan**. Varios frameworks los ignoran por
  defecto (DRF, Gin, Laravel, Spring); los paquetes desactivan ese comportamiento.
- **Autenticación por defecto**: toda ruta necesita una credencial verificada salvo que la
  ficha del caso de uso la declare pública. El propietario de un registro sale de la
  credencial, nunca del cuerpo de la petición.
- **Comprobaciones de propiedad**: un registro de otro actor responde 404.
- **Un único lugar que traduce los errores a HTTP**: los incumplimientos del contrato
  responden 400, las reglas de negocio `RN-xxx` responden 422 con el identificador de la
  regla, los conflictos con una regla de unicidad responden 409, y los errores inesperados
  se registran y responden 500 sin detalles internos.
- **Tests por caso de uso**: tests unitarios por flujo principal, flujo alternativo y
  regla, más tests de extremo a extremo para 201, la regla (422), un campo desconocido
  (400), JSON mal formado (400), un solicitante anónimo (401), un registro de otro actor
  (404) y un conflicto de unicidad (409).
- **Enlaces de trazabilidad** en el comentario de documentación de cada caso de uso (`@rup UC-001 RF-001`).

Las reglas que hay detrás de estos puntos están en [Diseño modular y código seguro](secure-coding.md).

## Qué contiene un paquete { #what-a-pack-contains }

| Sección | Contenido |
| --- | --- |
| Arquitectura | Dónde viven los casos de uso, los contratos, las fronteras y la persistencia |
| Módulos | Superficie pública de un módulo, dependencias permitidas, cómo se evitan los ciclos |
| Estructura | Los ficheros que se generan por módulo |
| Persistencia | Cómo se inyecta el store y dónde se abren las transacciones |
| Errores | El tipo de error y la traducción única a HTTP |
| Seguridad | Los controles del framework: validación, autenticación, cabeceras, límites, auditorías |
| Tests | Patrones unitarios y de extremo a extremo |
| Enlaces de trazabilidad | La sintaxis del comentario de documentación |
| Plantillas | Esqueletos para rellenar de cada fichero generado |
| Antes de dar por terminado | Los comandos que el agente ejecuta y comunica, por ejemplo formateador, linter, comprobador de tipos, tests y auditoría de dependencias |

Una guía de ORM contiene la correspondencia, las relaciones, las migraciones, las
transacciones, las consultas, la seguridad y los tests de su ORM, además de la integración
con los paquetes a los que sirve. La construcción de Pro rechaza un paquete o una guía a
los que les falte una sección.

## Cómo se prueban los paquetes { #how-the-packs-are-proven }

Cada paquete y cada guía se probaron antes de publicarse, no solo se revisaron: sus
plantillas se rellenaron con un pequeño módulo de ejemplo, que se construyó y se probó en
Docker contra PostgreSQL 17 con las versiones de las tablas anteriores. Cada ejecución
comprobó las migraciones en ambos sentidos, la comprobación de desviación, el formateador,
el linter con los avisos como errores, y los tests unitarios y de extremo a extremo.
Ejecutarlos reveló defectos que leer las plantillas no habría revelado, y ahora cada guía
los indica, por ejemplo:

- Prisma 7 sacó la URL de conexión del esquema;
- Alembic no elimina los tipos enum de PostgreSQL al hacer downgrade;
- DRF responde 403 en lugar de 401 salvo que la clase de autenticación establezca una cabecera de desafío;
- EF Core debe fijarse a una misma versión en el proveedor y en sus herramientas.

## Relacionado { #related }

[De RUP a código](rup-to-code.md) · [Diseño modular y código seguro](secure-coding.md) ·
[Bibliotecas de dominio](domain-libraries.md)
