# Agenda y Gestión para Taller de Motocicletas · Demo

Demo navegable de un sistema para administrar un taller mecánico de motos: **citas**, **clientes y motos**, **servicios**, **inventario**, **empleados** y **facturación**, con perfiles de administrador y empleado.

> **Este repositorio contiene solo la demo estática.** Los datos son ficticios y se guardan en el navegador (`localStorage`); no hay backend ni base de datos. El código fuente completo (PHP + PostgreSQL) vive en un repositorio privado y está disponible bajo petición.

## Demo en línea

👉 **[Abrir la demo](https://jjavierc45845.github.io/Agenda_taller_mecanico/)**

Puedes entrar como **Admin** o como **Empleado** para ver cómo cambian el menú y los permisos.

## Qué puedes probar

- **Menú** con tarjetas de acceso rápido y resumen del taller.
- **Citas**: agendar, buscar, cambiar de estado y eliminar.
- **Clientes y motos**: alta, edición, eliminación y búsqueda.
- **Servicios y categorías**: catálogo con costo y duración.
- **Inventario**: refacciones con existencias, precio y alerta de stock bajo.
- **Empleados**: personal y rol (Admin / Empleado).
- **Cobrar**: carrito con servicios y refacciones; al facturar se descuenta el inventario.
- **Facturas**: historial, cambio de estado, recibo e impresión.
- Los cambios persisten en `localStorage`; puedes **cerrar sesión** y restablecer la demo desde el menú.

## Tecnologías

| Capa | Herramientas |
| --- | --- |
| Frontend | HTML5, CSS3, JavaScript vanilla |
| UI | Bootstrap 5.3 + Bootstrap Icons (CDN) |
| Persistencia | `localStorage` (sin servidor) |

## Estructura

```
├── index.html          # Entrada / selección de perfil
├── menu.html           # Menú principal (según rol)
├── citas.html          # Citas agendadas y estados
├── agendar.html        # Alta de citas
├── clientes.html       # Clientes y motos
├── servicios.html      # Servicios y categorías
├── inventario.html     # Refacciones y existencias
├── empleados.html      # Personal y roles
├── cobrar.html         # Carrito y generación de factura
├── facturas.html       # Historial y recibos
├── js/datos.js         # Datos ficticios iniciales
├── js/demo.js          # Sesión, permisos, almacenamiento y utilidades
├── style/estandar.css  # Tema original del sistema
└── style/demo.css      # Ajustes de la demo
```

## Código fuente completo

La versión original funciona con **PHP 8 + PostgreSQL** e incluye autenticación con bcrypt, sesiones, PDO y endpoints para cada módulo. Por seguridad, ese código y el dump de la base de datos se mantienen en un repositorio privado. Si necesitas revisarlo, escríbeme.

## Autor

**José Javier Cano García**
