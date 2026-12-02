/* ============================================================
   Núcleo de la demo · Taller de motocicletas
   Datos en memoria + localStorage, sin backend.
   ============================================================ */

window.Demo = (function () {
    "use strict";

    const CLAVE = "demo-taller-v1";
    const CLAVE_SESION = "demo-taller-sesion";
    const POR_PAGINA = 8;

    const ESTADOS = [
        "En diagnóstico",
        "En reparación / Servicio",
        "Esperando refacciones / Productos",
        "Lista para entregar",
        "completada"
    ];

    /* ---------------- estado ---------------- */

    const clonar = (obj) => JSON.parse(JSON.stringify(obj));

    function cargar() {
        try {
            const guardado = localStorage.getItem(CLAVE);
            if (guardado) return JSON.parse(guardado);
        } catch (e) {
            console.warn("No se pudo leer el almacenamiento local", e);
        }
        return clonar(window.DATOS_DEMO);
    }

    const estado = cargar();

    function guardar() {
        try {
            localStorage.setItem(CLAVE, JSON.stringify(estado));
        } catch (e) {
            console.warn("No se pudo guardar el estado de la demo", e);
        }
    }

    function reiniciar() {
        localStorage.removeItem(CLAVE);
        localStorage.removeItem(CLAVE_SESION);
        location.href = "index.html";
    }

    function nuevoId(coleccion) {
        return estado[coleccion].reduce((max, item) => Math.max(max, item.id), 0) + 1;
    }

    /* ---------------- formato ---------------- */

    const formatoDinero = new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
        minimumFractionDigits: 2
    });

    const dinero = (valor) => formatoDinero.format(Number(valor) || 0);

    function esc(texto) {
        return String(texto ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function fecha(iso) {
        if (!iso) return "—";
        const [a, m, d] = iso.split("-");
        return `${d}/${m}/${a}`;
    }

    function fechaLarga(iso) {
        if (!iso) return "—";
        const d = new Date(iso + "T00:00:00");
        return d.toLocaleDateString("es-MX", {
            weekday: "short",
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    }

    function hoyISO() {
        const d = new Date();
        const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
        return z.toISOString().slice(0, 10);
    }

    /* ---------------- catálogos ---------------- */

    const porId = (coleccion, id) => estado[coleccion].find((x) => x.id === Number(id)) || null;

    const cliente = (id) => porId("clientes", id);
    const moto = (id) => porId("motos", id);
    const servicio = (id) => porId("servicios", id);
    const producto = (id) => porId("inventario", id);
    const categoria = (id) => porId("categorias", id);
    const empleado = (id) => porId("empleados", id);
    const rol = (id) => porId("roles", id);

    const nombreCliente = (id) => (cliente(id) ? cliente(id).nombre : "Cliente eliminado");
    const nombreMoto = (id) => {
        const m = moto(id);
        return m ? `${m.modelo} · ${m.placa}` : "Moto eliminada";
    };

    function claseEstado(valor) {
        const texto = String(valor || "").toLowerCase();
        if (texto.startsWith("diagn")) return "estado-diagnostico";
        if (texto.startsWith("repar")) return "estado-reparacion";
        if (texto.startsWith("esperando")) return "estado-espera";
        if (texto.startsWith("lista")) return "estado-lista";
        if (texto.startsWith("complet")) return "estado-completada";
        if (texto.startsWith("pagad")) return "estado-pagada";
        if (texto.startsWith("pendien")) return "estado-pendiente";
        if (texto.startsWith("cancel")) return "estado-cancelada";
        return "estado-completada";
    }

    function badgeEstado(valor) {
        return `<span class="estado ${claseEstado(valor)}">${esc(valor)}</span>`;
    }

    /* ---------------- avisos ---------------- */

    let temporizadorToast = null;

    function toast(mensaje, tipo = "exito") {
        let caja = document.getElementById("toast-demo");
        if (!caja) {
            caja = document.createElement("div");
            caja.id = "toast-demo";
            caja.className = "toast-demo";
            document.body.appendChild(caja);
        }
        const iconos = {
            exito: "bi-check-circle-fill",
            error: "bi-exclamation-triangle-fill",
            info: "bi-info-circle-fill"
        };
        caja.className = `toast-demo ${tipo}`;
        caja.innerHTML = `<i class="bi ${iconos[tipo] || iconos.info}"></i><div>${esc(mensaje)}</div>`;
        requestAnimationFrame(() => caja.classList.add("visible"));
        clearTimeout(temporizadorToast);
        temporizadorToast = setTimeout(() => caja.classList.remove("visible"), 3400);
    }

    /* ---------------- sesión ---------------- */

    function sesion() {
        try {
            const datos = JSON.parse(localStorage.getItem(CLAVE_SESION) || "null");
            return datos && datos.nombre ? datos : null;
        } catch (e) {
            return null;
        }
    }

    function entrar(datos) {
        localStorage.setItem(CLAVE_SESION, JSON.stringify(datos));
    }

    function salir() {
        localStorage.removeItem(CLAVE_SESION);
        location.href = "index.html";
    }

    function proteger() {
        if (!sesion()) {
            location.replace("index.html");
            return false;
        }
        return true;
    }

    function esAdmin() {
        const s = sesion();
        return !!s && s.rol === "Admin";
    }

    function soloAdmin() {
        if (!proteger()) return false;
        if (!esAdmin()) {
            location.replace("menu.html?denegado=1");
            return false;
        }
        return true;
    }

    /* ---------------- barra lateral ---------------- */

    const enlaces = [
        { clave: "menu", href: "menu.html", icono: "bi-grid-1x2-fill", texto: "Menú", roles: ["Admin", "Empleado"] },
        { clave: "citas", href: "citas.html", icono: "bi-calendar2-check-fill", texto: "Citas", roles: ["Admin", "Empleado"] },
        { clave: "agendar", href: "agendar.html", icono: "bi-calendar-plus-fill", texto: "Agendar", roles: ["Admin", "Empleado"] },
        { clave: "clientes", href: "clientes.html", icono: "bi-people-fill", texto: "Clientes", roles: ["Admin", "Empleado"] },
        { clave: "cobrar", href: "cobrar.html", icono: "bi-cash-coin", texto: "Cobrar", roles: ["Admin", "Empleado"] },
        { clave: "facturas", href: "facturas.html", icono: "bi-receipt", texto: "Facturas", roles: ["Admin", "Empleado"] },
        { clave: "servicios", href: "servicios.html", icono: "bi-tools", texto: "Servicios", roles: ["Admin"] },
        { clave: "inventario", href: "inventario.html", icono: "bi-box-seam-fill", texto: "Inventario", roles: ["Admin"] },
        { clave: "empleados", href: "empleados.html", icono: "bi-person-badge-fill", texto: "Empleados", roles: ["Admin"] }
    ];

    function montarSidebar(activo) {
        const contenedor = document.getElementById("sidebar");
        if (!contenedor) return;
        const s = sesion();
        if (!s) return;

        const visibles = enlaces.filter((e) => e.roles.includes(s.rol));

        contenedor.innerHTML = `
            <div class="brand">
                <i class="bi bi-wrench-adjustable-circle-fill fs-4"></i>
                <span>Taller Moto</span>
            </div>
            <ul class="nav flex-column">
                ${visibles
                    .map(
                        (e) => `
                    <li class="nav-item">
                        <a href="${e.href}" class="nav-link ${e.clave === activo ? "active" : ""}">
                            <i class="bi ${e.icono}"></i><span class="sidebar-text">${e.texto}</span>
                        </a>
                    </li>`
                    )
                    .join("")}
            </ul>
            <div class="sesion">
                <div class="usuario">
                    <i class="bi bi-person-circle me-1"></i>${esc(s.nombre)} · ${esc(s.rol)}
                </div>
                <button class="btn btn-secondary btn-salir mb-2" id="btn-reiniciar">
                    <i class="bi bi-arrow-counterclockwise me-1"></i>Reiniciar demo
                </button>
                <button class="btn btn-accent btn-salir" id="btn-salir">
                    Salir <i class="bi bi-box-arrow-right ms-1"></i>
                </button>
            </div>`;

        const reiniciarBtn = document.getElementById("btn-reiniciar");
        if (reiniciarBtn) {
            reiniciarBtn.addEventListener("click", () => {
                if (confirm("¿Restablecer los datos de ejemplo? Se perderán los cambios que hayas hecho en la demo.")) {
                    reiniciar();
                }
            });
        }

        const salirBtn = document.getElementById("btn-salir");
        if (salirBtn) salirBtn.addEventListener("click", salir);
    }

    /* ---------------- tablas ---------------- */

    function paginacionHTML(pagina, totalPaginas) {
        if (totalPaginas <= 1) return "";
        const botones = [];
        const desde = Math.max(1, Math.min(pagina - 2, totalPaginas - 4));
        const hasta = Math.min(totalPaginas, desde + 4);

        botones.push(`<li class="page-item ${pagina === 1 ? "disabled" : ""}">
            <a class="page-link" href="#" data-pagina="${pagina - 1}">Anterior</a></li>`);

        for (let i = desde; i <= hasta; i++) {
            botones.push(`<li class="page-item ${i === pagina ? "active" : ""}">
                <a class="page-link" href="#" data-pagina="${i}">${i}</a></li>`);
        }

        botones.push(`<li class="page-item ${pagina === totalPaginas ? "disabled" : ""}">
            <a class="page-link" href="#" data-pagina="${pagina + 1}">Siguiente</a></li>`);

        return `<ul class="pagination pagination-sm paginador justify-content-end mb-0">${botones.join("")}</ul>`;
    }

    function tabla(opciones) {
        const tbody = document.querySelector(opciones.tbody);
        const paginador = document.querySelector(opciones.paginador);
        const buscador = opciones.buscador ? document.querySelector(opciones.buscador) : null;
        const porPagina = opciones.porPagina || POR_PAGINA;
        let pagina = 1;

        function pintar() {
            const consulta = (buscador ? buscador.value : "").trim().toLowerCase();
            const todos = opciones.datos();
            const lista =
                consulta && opciones.busca
                    ? todos.filter((item) => opciones.busca(item).toLowerCase().includes(consulta))
                    : todos;

            const totalPaginas = Math.max(1, Math.ceil(lista.length / porPagina));
            if (pagina > totalPaginas) pagina = totalPaginas;

            const inicio = (pagina - 1) * porPagina;
            const trozo = lista.slice(inicio, inicio + porPagina);

            tbody.innerHTML = trozo.length
                ? trozo.map(opciones.fila).join("")
                : `<tr><td colspan="${opciones.columnas}" class="tabla-vacia">
                       <i class="bi bi-inbox fs-4 d-block mb-2"></i>${opciones.vacio || "Sin resultados"}
                   </td></tr>`;

            if (paginador) {
                paginador.innerHTML = paginacionHTML(pagina, totalPaginas);
                paginador.querySelectorAll("[data-pagina]").forEach((enlace) => {
                    enlace.addEventListener("click", (evento) => {
                        evento.preventDefault();
                        const destino = Number(enlace.dataset.pagina);
                        if (destino >= 1 && destino <= totalPaginas) {
                            pagina = destino;
                            pintar();
                        }
                    });
                });
            }

            if (opciones.alPintar) opciones.alPintar(lista);
        }

        if (buscador) {
            buscador.addEventListener("input", () => {
                pagina = 1;
                pintar();
            });
        }

        pintar();
        return { refrescar: pintar };
    }

    /* ---------------- utilidades ---------------- */

    function sumar(lista, campo) {
        return lista.reduce((total, item) => total + Number(item[campo || "monto"] || 0), 0);
    }

    function nombreRol(id) {
        const r = rol(id);
        return r ? r.nombre : "—";
    }

    return {
        estado,
        guardar,
        reiniciar,
        nuevoId,
        dinero,
        esc,
        fecha,
        fechaLarga,
        hoyISO,
        ESTADOS,
        cliente,
        moto,
        servicio,
        producto,
        categoria,
        empleado,
        rol,
        nombreCliente,
        nombreMoto,
        nombreRol,
        claseEstado,
        badgeEstado,
        toast,
        sesion,
        entrar,
        salir,
        proteger,
        esAdmin,
        soloAdmin,
        montarSidebar,
        tabla,
        sumar
    };
})();
