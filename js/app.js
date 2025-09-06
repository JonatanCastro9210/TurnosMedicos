//Carga de Especialidades
fetch("data/especialidades.js")
.then(res => res.json())
.then(data => {
    const select = document.getElementById("especialidad")
    data.forEach(esp => {
        const opt = document.createElement("option")
        opt.value = esp.nombre;
        opt.textContent = esp.nombre;
        select.appendChild(opt);
    });
})
.catch(() => {
    feedback.textContent = "Error al cargar las especialidades";
});

//JSON parse
let turnos = JSON.parse(localStorage.getItem('turnos')) || [];

//DOM
const form = document.getElementById("formTurno");
const list = document.getElementById("turno-list");
const feedback = document.getElementById("feedback");
const inputBuscar = document.getElementById("buscarPaciente");
const btnBuscar = document.getElementById("buscar");
const fechaInput = document.getElementById("fecha");

//Calendario
document.addEventListener("DOMContentLoaded", () => {
    const calendar = new VanillaCalendarPro("#calendar", {
        settings: {
            lang: "es",
            selection: { day: "single" },
            visibility: { weekend: true },
        },
        actions: {
            clickDay(event, self) {
                document.getElementById("fecha").value = self.selectedDates[0];
            },
        },
    });
    calendar.init();
    mostrarTurnos(turnos);
});


//Mostrar Turnos
function mostrarTurnos(arr) {
    list.innerHTML = "";
    if (arr.length === 0) {
        list.innerHTML = "<li>No hay turnos disponibles</li>";
        return;
    }

    arr.forEach((t, i) => {
        const li = document.createElement("li")
        li.innerHTML = `
        <span>${t.paciente} - ${t.especialidad} - ${t.fecha}</span>
        <button class="btn-eliminar" data-index="${i}">Eliminar</button>`;
        list.appendChild(li)
    });
}

//Guardar en Storage

function guardarTurnos() {
    localStorage.setItem('turnos', JSON.stringify(turnos))
}
//Reserva de Turno

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const paciente = document.getElementById("paciente").value.trim();
    const especialidad = document.getElementById("especialidad").value;
    const fecha = document.getElementById("fecha").value;
//Validacion de fecha
    const hoy = new Date().toISOString().split("T")[0];
    if (fecha < hoy) {
        Swal.fire({
        icon: "error",
        title: "Fecha Invalida",
        text: "No se pueden reservar turnos en fechas anteriores.",
    });
    return;
}
    
    turnos.push({ paciente, especialidad, fecha });
    guardarStorage();
    mostrarTurnos(turnos);

    Swall.fire({
        icon:"success",
        title: "Turno Reservado",
        text: 'Paciente: ${paciente} - ${especialidad} - ${fecha}',
    });

    form.reset();
    fechaInput.value = "";
});
 //Cancelar Turno

 list.addEventListener("click", (e) => {
    if (e.target.classList.contains("cancelar")) {
        const i = e.target.dataset.index;
        turnos.splice(i, 1);
        guardarStorage();
        mostrarTurnos(turnos);
        Swal.fire({icon: "warning", title: "Turno Cancelado"});
    }
});

//Buscar por Nombre

btnBuscar.addEventListener("click", () => {
    const texto = inputBuscar.value.trim().toLowerCase();
    const filtrados = turnos.filter(t =>
        t.paciente.toLowerCase().includes(texto)
    );
    mostrarTurnos(filtrados);
});






