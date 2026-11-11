const INDICACIONES = {
    ant_pac: "Antes del paciente",
    ant_asept: "Antes de accion aseptica",
    desp_fc: "Despues de fluidos corporales",
    desp_pac: "Despues del paciente",
    desp_ent_p: "Despues del entorno del paciente"
}

const ACCIONES = {
    fm: "Fricción de manos",
    lv: "Lavado de manos",
    omision: "Omisión",
    guantes: "Guantes"
}


async function cargar(desde = "", hasta = "") {
    const datos = new URLSearchParams({ desde: desde, hasta: hasta });
    const respuestas = await fetch(`/api/lavado?${datos}`);
    const chequeo = await respuestas.json()
    let totalChequeos = 0;

    for (const c of chequeo) {
        totalChequeos += c.bloques.length;
    }
    document.getElementById("contador").textContent = `${chequeo.length} registros · ${totalChequeos} chequeos`;

    if (chequeo.length === 0) {
        document.getElementById("higiene").innerHTML = "<p>No hay registros en esas fechas.</p>";
        return;
    }

    let html = "";
    for (const c of chequeo.reverse()) {
        const fecha = c.hora ? new Date(c.hora).toLocaleString("es-CO") : "Sin fecha";

        let detalles = "";
        for (const i of c.bloques) {
            detalles += `<li>${i.n}.  ${INDICACIONES[i.indicacion]}: ${ACCIONES[i.accion]}</li>`;
        }

        html += `
        <div class="tarjeta">
        <h3>Perfil: ${c.perfil}</h3>
        <h3>Servicio: ${c.servicio}</h3>
        <p>${fecha}</p>
        <h4>Chequeos realizados: ${c.bloques.length}</h4>
        <ul class="detalle">${detalles}</ul>
        <div class="descargar">
            <a href="/api/lavado/excel/${c.id}" class="boton">Descargar</a>
        </div>
        </div>
        `
    }
    document.getElementById("higiene").innerHTML = html;
}
cargar();

document.getElementById("filtrar").addEventListener("click", () => {
    const desde = document.getElementById("desde").value;
    const hasta = document.getElementById("hasta").value;
    cargar(desde, hasta);
});

document.getElementById("quitarFiltro").addEventListener("click", () => {
    document.getElementById("desde").value = "";
    document.getElementById("hasta").value = "";
    cargar();
});