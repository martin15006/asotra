async function cargar(desde = "", hasta = "") {
    const datos = new URLSearchParams({ desde: desde, hasta: hasta });
    const respuestas = await fetch(`/api/formularios?${datos}`);
    const registros = await respuestas.json();
    document.getElementById("contador").textContent = `${registros.length} habitaciones revisadas`;

    if (registros.length === 0) {
        document.getElementById("lista").innerHTML = "<p>No hay registros en esas fechas.</p>";
        return;
    }

    let html = "";
    for (const r of registros.reverse()) {
        const fecha = r.hora ? new Date(r.hora).toLocaleString("es-CO") : "Sin fecha";

        const cumplieron = r.items.filter(c => c.estados === "cumple").length;
        const no_cumplieron = r.items.filter(c => c.estados === "no_cumple").length;
        const evaluado = cumplieron + no_cumplieron;
        const no_aplicaron = r.items.filter(c => c.estados === "no_aplica").length;

        const cumplimiento = evaluado > 0
            ? Math.round(cumplieron / evaluado * 100) + "%"
            : "-";

        html += `
        <div class="tarjeta">
            <h3>Habitación ${r.habitacion}</h3>
            <p>${fecha}</p>
            <p>cumple: ${cumplieron}</p>
            <p>no cumple: ${no_cumplieron}</p>
            <p>no aplica: ${no_aplicaron}</p>
            <p>Estados: ${cumplieron} de ${r.items.length}</p>
            <p>Evaluados: ${evaluado}</p>
            <p>porcentaje: ${cumplimiento}</p>
            <div class="barra">
                <a href="/api/formularios/excel/${r.id}" class="boton">Descargar</a>
            </div>
        </div>
        `;
    }
    document.getElementById("lista").innerHTML = html;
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
