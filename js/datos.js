/* ============================================================
   Datos ficticios · Taller de motocicletas (demo)
   ============================================================ */

(function () {
    "use strict";

    const iso = (d) => {
        const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
        return z.toISOString().slice(0, 10);
    };

    const hoy = new Date();
    const hoyISO = iso(hoy);

    const dia = (desplazamiento) => {
        const d = new Date(hoy);
        d.setDate(d.getDate() + desplazamiento);
        return iso(d);
    };

    const hace = (dias) => dia(-dias);

    window.DATOS_DEMO = {
        roles: [
            { id: 1, nombre: "Admin" },
            { id: 2, nombre: "Empleado" }
        ],

        empleados: [
            { id: 1, nombre: "Javier Cano", rol_id: 1, fecha_creacion: hace(180) },
            { id: 2, nombre: "Luis Ramírez", rol_id: 2, fecha_creacion: hace(120) },
            { id: 3, nombre: "Ana Torres", rol_id: 2, fecha_creacion: hace(45) }
        ],

        clientes: [
            { id: 1, nombre: "Juan Pérez", telefono: "477 123 4567", fecha_creacion: hace(150) },
            { id: 2, nombre: "María López", telefono: "477 987 6543", fecha_creacion: hace(120) },
            { id: 3, nombre: "Carlos Hernández", telefono: "477 555 1212", fecha_creacion: hace(90) },
            { id: 4, nombre: "Ana Martínez", telefono: "477 444 8899", fecha_creacion: hace(60) },
            { id: 5, nombre: "Roberto Díaz", telefono: "477 333 7766", fecha_creacion: hace(30) }
        ],

        motos: [
            { id: 1, cliente_id: 1, modelo: "Italika FT150", placa: "JNP-12-34", ano: 2021 },
            { id: 2, cliente_id: 1, modelo: "Honda CB190R", placa: "ABC-55-67", ano: 2020 },
            { id: 3, cliente_id: 2, modelo: "Yamaha FZ25", placa: "MLP-88-21", ano: 2022 },
            { id: 4, cliente_id: 3, modelo: "Vento Nitro 250", placa: "CHR-10-20", ano: 2019 },
            { id: 5, cliente_id: 4, modelo: "Bajaj Pulsar NS200", placa: "AMT-45-90", ano: 2023 },
            { id: 6, cliente_id: 5, modelo: "Suzuki Gixxer 150", placa: "RBD-77-11", ano: 2018 }
        ],

        categorias: [
            { id: 1, nombre: "Lubricantes", descripcion: "Aceites, filtros y aditivos" },
            { id: 2, nombre: "Frenos", descripcion: "Balatas, discos y líquido de frenos" },
            { id: 3, nombre: "Llantas", descripcion: "Llantas, cámaras y válvulas" },
            { id: 4, nombre: "Eléctrico", descripcion: "Baterías, bujías y focos" },
            { id: 5, nombre: "Motor", descripcion: "Kits de arrastre y refacciones internas" },
            { id: 6, nombre: "Accesorios", descripcion: "Espejos, manubrios y defensas" }
        ],

        servicios: [
            { id: 1, nombre: "Cambio de aceite y filtro", costo_general: 450, descripcion: "Aceite 20W-50 y filtro nuevo", duracion_estimada: 30 },
            { id: 2, nombre: "Afinación mayor", costo_general: 1200, descripcion: "Limpieza de carburador, bujía, filtros y ajustes", duracion_estimada: 120 },
            { id: 3, nombre: "Cambio de balatas", costo_general: 650, descripcion: "Balatas delanteras o traseras", duracion_estimada: 45 },
            { id: 4, nombre: "Ajuste de cadena", costo_general: 250, descripcion: "Tensión y lubricación del kit de arrastre", duracion_estimada: 20 },
            { id: 5, nombre: "Cambio de llanta", costo_general: 900, descripcion: "Mano de obra por cambio y balanceo", duracion_estimada: 60 },
            { id: 6, nombre: "Diagnóstico eléctrico", costo_general: 400, descripcion: "Revisión de batería, cargador y luces", duracion_estimada: 40 },
            { id: 7, nombre: "Limpieza de carburador", costo_general: 550, descripcion: "Desmontaje, limpieza y calibración", duracion_estimada: 90 },
            { id: 8, nombre: "Reparación de frenos", costo_general: 700, descripcion: "Purgado y ajuste del sistema de frenos", duracion_estimada: 60 }
        ],

        inventario: [
            { id: 1, codigo_producto: "ACE-001", nombre: "Aceite 20W-50 (1 L)", categoria_id: 1, cantidad: 24, precio_unitario: 180 },
            { id: 2, codigo_producto: "ACE-002", nombre: "Filtro de aceite universal", categoria_id: 1, cantidad: 15, precio_unitario: 95 },
            { id: 3, codigo_producto: "FRE-001", nombre: "Balatas delanteras", categoria_id: 2, cantidad: 8, precio_unitario: 320 },
            { id: 4, codigo_producto: "FRE-002", nombre: "Balatas traseras", categoria_id: 2, cantidad: 4, precio_unitario: 290 },
            { id: 5, codigo_producto: "LLA-001", nombre: "Llanta 90/90-17", categoria_id: 3, cantidad: 6, precio_unitario: 850 },
            { id: 6, codigo_producto: "LLA-002", nombre: "Cámara para llanta", categoria_id: 3, cantidad: 10, precio_unitario: 150 },
            { id: 7, codigo_producto: "ELE-001", nombre: "Batería 12V", categoria_id: 4, cantidad: 3, precio_unitario: 1250 },
            { id: 8, codigo_producto: "ELE-002", nombre: "Bujía NGK", categoria_id: 4, cantidad: 20, precio_unitario: 120 },
            { id: 9, codigo_producto: "MOT-001", nombre: "Kit de arrastre", categoria_id: 5, cantidad: 5, precio_unitario: 780 },
            { id: 10, codigo_producto: "ACC-001", nombre: "Espejo retrovisor", categoria_id: 6, cantidad: 2, precio_unitario: 220 }
        ],

        citas: [
            {
                id: 1, cliente_id: 1, moto_id: 1, telefono: "477 123 4567", email: "juan.perez@ejemplo.com",
                kilometros: 18450, fecha_cita: hoyISO, hora_llegada: "10:00",
                estado: "En diagnóstico", servicios: [1, 4]
            },
            {
                id: 2, cliente_id: 2, moto_id: 3, telefono: "477 987 6543", email: "maria.lopez@ejemplo.com",
                kilometros: 9200, fecha_cita: hoyISO, hora_llegada: "12:30",
                estado: "En reparación / Servicio", servicios: [2]
            },
            {
                id: 3, cliente_id: 3, moto_id: 4, telefono: "477 555 1212", email: "carlos.h@ejemplo.com",
                kilometros: 32100, fecha_cita: hoyISO, hora_llegada: "16:00",
                estado: "Esperando refacciones / Productos", servicios: [7]
            },
            {
                id: 4, cliente_id: 4, moto_id: 5, telefono: "477 444 8899", email: "ana.martinez@ejemplo.com",
                kilometros: 4300, fecha_cita: dia(1), hora_llegada: "09:00",
                estado: "En diagnóstico", servicios: [1, 3]
            },
            {
                id: 5, cliente_id: 5, moto_id: 6, telefono: "477 333 7766", email: "roberto.diaz@ejemplo.com",
                kilometros: 27800, fecha_cita: hace(1), hora_llegada: "11:30",
                estado: "Lista para entregar", servicios: [3, 8]
            },
            {
                id: 6, cliente_id: 1, moto_id: 2, telefono: "477 123 4567", email: "juan.perez@ejemplo.com",
                kilometros: 12050, fecha_cita: hace(2), hora_llegada: "15:00",
                estado: "completada", servicios: [1]
            },
            {
                id: 7, cliente_id: 2, moto_id: 3, telefono: "477 987 6543", email: "maria.lopez@ejemplo.com",
                kilometros: 8800, fecha_cita: hace(3), hora_llegada: "10:30",
                estado: "completada", servicios: [6]
            },
            {
                id: 8, cliente_id: 4, moto_id: 5, telefono: "477 444 8899", email: "ana.martinez@ejemplo.com",
                kilometros: 3900, fecha_cita: hace(5), hora_llegada: "17:00",
                estado: "completada", servicios: [5]
            }
        ],

        facturas: [
            {
                id: 1, numero_factura: "F1001", cliente_id: 1, moto_id: 2, fecha_emision: hace(2),
                total: 450, estado: "pagada", empleado_id: 1,
                detalles: [
                    { tipo: "servicio", servicio_id: 1, producto_id: null, descripcion: "Cambio de aceite y filtro", cantidad: 1, precio_unitario: 450 }
                ]
            },
            {
                id: 2, numero_factura: "F1002", cliente_id: 2, moto_id: 3, fecha_emision: hace(3),
                total: 520, estado: "pagada", empleado_id: 2,
                detalles: [
                    { tipo: "servicio", servicio_id: 6, producto_id: null, descripcion: "Diagnóstico eléctrico", cantidad: 1, precio_unitario: 400 },
                    { tipo: "producto", servicio_id: null, producto_id: 8, descripcion: "Bujía NGK", cantidad: 1, precio_unitario: 120 }
                ]
            },
            {
                id: 3, numero_factura: "F1003", cliente_id: 5, moto_id: 6, fecha_emision: hace(1),
                total: 780, estado: "pendiente", empleado_id: 1,
                detalles: [
                    { tipo: "servicio", servicio_id: 3, producto_id: null, descripcion: "Cambio de balatas", cantidad: 1, precio_unitario: 650 },
                    { tipo: "producto", servicio_id: null, producto_id: 10, descripcion: "Espejo retrovisor", cantidad: 1, precio_unitario: 130 }
                ]
            }
        ]
    };
})();
