---
title: Bibliotecas de dominio
description: Trece puntos de partida listos para dominios habituales en rup-flow Pro, qué contiene cada uno y la biblioteca lms en detalle.
edition: pro
since: "1.0"
---

# Bibliotecas de dominio

Una biblioteca de dominio es un punto de partida para un proyecto cuyo objetivo coincide
con un dominio conocido: un modelo de dominio clasificado por importancia, actores, una
lista de casos de uso, los ciclos de vida de las entidades y las preguntas que hay que
hacer antes de usarla. Las bibliotecas están en la carpeta `domains` de la skill Pro.

Todo lo que contiene una biblioteca está marcado como *asumido*. El agente la adapta a tu
objetivo, te pide que confirmes cada regla y traslada lo que no se confirma a las
preguntas abiertas. Nunca presenta una biblioteca como tus requisitos.

## Incluidas { #included }

| Biblioteca | Dominio | Ciclo de vida que dibuja | Desde |
| --- | --- | --- | --- |
| `identity-access` | Usuarios, organizaciones, pertenencias, roles y permisos, credenciales, sesiones, invitaciones, auditoría | Cuenta de usuario | 1.1 |
| `ecommerce` | Catálogo, carrito, pedidos, pagos, envíos, devoluciones | Pedido | 1.1 |
| `saas-billing` | Planes y precios, suscripciones con pruebas y puestos, consumo medido, facturas, reclamación de impagos | Suscripción | 1.1 |
| `booking` | Recursos reservables, disponibilidad, bloqueos temporales, reservas, cancelaciones, ausencias | Reserva | 1.1 |
| `healthcare-clinic` | Pacientes, profesionales, citas, consultas, diagnósticos, recetas, consentimiento | Cita | 1.1 |
| `helpdesk` | Tickets, colas, objetivos de SLA, escalado, encuestas de satisfacción | Ticket | 1.1 |
| `crm` | Clientes potenciales, cuentas, contactos, oportunidades a través de un embudo, actividades, presupuestos | Oportunidad | 1.1 |
| `inventory-warehouse` | Artículos, almacenes y ubicaciones, lotes, recepciones, preparación de pedidos, traslados, recuentos | Orden de traslado | 1.1 |
| `hr-payroll` | Empleados, contratos, solicitudes y saldos de ausencias, ejecuciones de nómina, recibos de nómina | Solicitud de ausencia | 1.1 |
| `project-management` | Proyectos, tareas a través de un workflow, sprints, hitos, dependencias, registros de tiempo | Tarea | 1.1 |
| `banking-wallet` | Clientes con KYC, cuentas monedero, transferencias asentadas en un libro mayor de partida doble | Transferencia | 1.1 |
| `food-delivery` | Restaurantes, cartas, zonas de reparto, pedidos a través de la cocina, repartidores, seguimiento | Pedido | 1.1 |
| `lms` | Plataformas de aprendizaje: cursos, matrícula, actividades, calificación, finalización | Matrícula | 1.0 |

`identity-access` es la base de la mayoría de las demás: ofrécela junto a cualquier
biblioteca cuyos actores inicien sesión.

## Qué contiene una biblioteca { #what-a-library-contains }

| Parte | Contenido |
| --- | --- |
| `domain-model.puml` | Modelo clasificado por importancia con atributos y multiplicidades |
| `domain-model-simple.puml` | Solo entidades y relaciones |
| `entity-states.puml` | Ciclo de vida de la entidad principal; cada transición nombra su caso de uso |
| Diccionario de entidades | Nivel, definición y atributos clave de cada entidad |
| Reglas de negocio | Reglas comprobables `RN-xxx`, todas pendientes de confirmar |
| Actores y casos de uso | Actores principales y secundarios; casos de uso con su paquete y las reglas que afectan, listos para `RUP new use-case` |
| Aspectos no funcionales | Desde 1.1: los puntos de normativa, privacidad, concurrencia y seguridad del dominio, como PCI DSS para los pagos, datos de salud, licencias de dinero electrónico o menores en la educación, todos pendientes de confirmar |
| Preguntas que hacer | Lo que pregunta el agente antes de usar la biblioteca |

La construcción de Pro comprueba que cada biblioteca sea coherente con sus diagramas, y que
todos los diagramas se rendericen.

## Ejemplo: `lms` { #example-lms }

Todas las bibliotecas siguen esta forma. El agente la ofrece cuando el objetivo menciona
cursos, matrícula, alumnos y profesores, actividades, calificación o finalización.

### Entidades { #entities }

| Entidad | Nivel | Definición |
| --- | --- | --- |
| Enrolment | 1 | La participación de un alumno en un curso |
| Course | 1 | Una unidad docente con secciones y actividades |
| Learner | 2 | Persona que realiza cursos |
| Teacher | 2 | Persona que imparte un curso y califica |
| Section | 2 | Bloque ordenado de un curso |
| Activity | 3 | Algo que hace el alumno |
| Submission | 3 | El intento de un alumno en una actividad |
| Grade | 3 | Nota dada a una entrega |
| Category | 4 | Clasificación de los cursos en el catálogo |

### Reglas que confirmar { #rules-to-confirm }

- Un alumno tiene como máximo una matrícula activa por curso.
- Un alumno solo puede entregar en un curso en el que la matrícula está activa.
- Una nota está entre cero y la nota máxima de la actividad.
- Un curso está completado para un alumno cuando todas las actividades obligatorias tienen
  una nota aceptada.
- Solo un profesor del curso puede calificar sus entregas.
- Una matrícula cancelada conserva sus entregas y notas.

### Actores y casos de uso { #actors-and-use-cases }

Learner, Teacher, Manager y un sistema de notificaciones. Los casos de uso iniciales son
`enrolInCourse`, `cancelEnrolment`, `submitActivity`, `gradeSubmission`,
`completeCourse`, `publishCourse` y `reviewProgress`, cada uno con su paquete y las
reglas que afecta.

### Ciclo de vida { #lifecycle }

La matrícula pasa de activa a cancelada o completada; si un alumno puede volver a
matricularse es una pregunta que hace la biblioteca.

### Preguntas que hace antes de usarse { #questions-it-asks-before-use }

1. ¿Puede un alumno volver a matricularse después de cancelar o de suspender?
2. ¿Hay nota de aprobado, y es por actividad o por curso?
3. ¿La calificación admite varios calificadores o una recalificación, y se conservan las notas anteriores?
4. ¿La matrícula es de autoservicio, la aprueba un profesor o la asigna un responsable?
5. ¿La finalización se calcula o la declara un profesor?

## Relacionado { #related }

[Paquetes de framework y guías de ORM](packs.md) · [El conjunto de documentación completo](documentation-set.md)
