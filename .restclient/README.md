# REST Client de customers-ms

Abre `customers.api.http` en VS Code con la extensión **REST Client**
(`humao.rest-client`) y ejecuta cada bloque con **Send Request**.

La URL predeterminada usa Docker (`http://localhost:3002/api`). Para
`pnpm nx serve customers-ms`, cambia `@baseUrl` a `http://localhost:3001/api`.

1. Ejecuta `health` y comprueba que responde `{"status":"ok"}`.
2. Ejecuta `customersCsrf`. Mantén habilitado el almacenamiento de cookies
   de REST Client: las peticiones POST necesitan esa cookie y el token.
3. Ejecuta `createCustomer`. Cada ejecución genera un email y un documento
   distintos. La respuesta contiene `id`, `name` y `status`.
4. Opcionalmente ejecuta el bloque de datos inválidos para comprobar el 400.

Los controladores de creación, consulta, listado, actualización y eliminación
se registran por separado.
El healthcheck no comprueba el esquema de la base de datos. Antes de crear un
cliente, la base debe estar migrada al esquema Prisma actual; una tabla antigua
`Customer` no sustituye a la tabla `customers`.
