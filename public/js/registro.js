const form = document.getElementById('form-incidencia');
const mensaje = document.getElementById('mensaje');
const boton = form.querySelector('button[type="submit"]');
const botonCancelar = document.getElementById('cancelar');
const tituloFormulario = document.getElementById('titulo-formulario');
const tabla = document.getElementById('tabla-incidencias');
const campoId = document.getElementById('id');

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const datos = Object.fromEntries(new FormData(form));
    const editando = datos.id !== '';

    if (datos.fecha_fin < datos.fecha_inicio) {
        mostrarMensaje('La fecha de fin no puede ser anterior a la fecha de inicio.', 'error');
        return;
    }

    // Evita registros duplicados si el usuario presiona el botón varias veces
    boton.disabled = true;
    boton.textContent = 'Guardando...';

    try {
        const respuesta = await fetch(editando ? 'incidents/update.php' : 'incidents/create.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos),
        });
        const resultado = await respuesta.json();

        mostrarMensaje(resultado.mensaje, resultado.ok ? 'exito' : 'error');
        if (resultado.ok) {
            limpiarFormulario();
            cargarIncidencias();
        }
    } catch {
        mostrarMensaje('No fue posible comunicarse con el servidor.', 'error');
    } finally {
        boton.disabled = false;
        boton.textContent = campoId.value ? 'Actualizar incidencia' : 'Guardar incidencia';
    }
});

botonCancelar.addEventListener('click', limpiarFormulario);

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `mensaje ${tipo}`;
}

// Listado de incidencias
async function cargarIncidencias() {
    try {
        const respuesta = await fetch('incidents/list.php');
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            mostrarMensaje(resultado.mensaje, 'error');
            return;
        }
        dibujarIncidencias(resultado.incidencias);
    } catch {
        mostrarMensaje('No fue posible cargar las incidencias.', 'error');
    }
}

function dibujarIncidencias(incidencias) {
    tabla.innerHTML = '';

    if (incidencias.length === 0) {
        const fila = tabla.insertRow();
        const celda = fila.insertCell();
        celda.colSpan = 8;
        celda.textContent = 'No hay incidencias registradas.';
        return;
    }

    incidencias.forEach((incidencia) => {
        const fila = tabla.insertRow();
        const valores = [
            incidencia.id,
            incidencia.empleado_id,
            incidencia.tipo,
            incidencia.fecha_inicio,
            incidencia.fecha_fin,
            incidencia.motivo,
            incidencia.estado,
        ];
        valores.forEach((valor) => {
            fila.insertCell().textContent = valor;
        });

        const botonEditar = document.createElement('button');
        botonEditar.type = 'button';
        botonEditar.className = 'editar';
        botonEditar.textContent = 'Editar';
        botonEditar.addEventListener('click', () => prepararEdicion(incidencia));

        const botonEliminar = document.createElement('button');
        botonEliminar.type = 'button';
        botonEliminar.className = 'eliminar';
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.addEventListener('click', () => eliminarIncidencia(incidencia.id));

        fila.insertCell().append(botonEditar, botonEliminar);
    });
}

// Edición de incidencias
function prepararEdicion(incidencia) {
    campoId.value = incidencia.id;
    form.empleado_id.value = incidencia.empleado_id;
    form.tipo.value = incidencia.tipo;
    form.fecha_inicio.value = incidencia.fecha_inicio;
    form.fecha_fin.value = incidencia.fecha_fin;
    form.motivo.value = incidencia.motivo;

    tituloFormulario.textContent = `Editar incidencia #${incidencia.id}`;
    boton.textContent = 'Actualizar incidencia';
    botonCancelar.hidden = false;
    form.scrollIntoView({ behavior: 'smooth' });
}

function limpiarFormulario() {
    form.reset();
    campoId.value = '';
    tituloFormulario.textContent = 'Registrar incidencia';
    boton.textContent = 'Guardar incidencia';
    botonCancelar.hidden = true;
}

// Eliminación de incidencias
async function eliminarIncidencia(id) {
    if (!confirm(`¿Eliminar la incidencia #${id}?`)) {
        return;
    }

    try {
        const respuesta = await fetch('incidents/delete.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id }),
        });
        const resultado = await respuesta.json();

        mostrarMensaje(resultado.mensaje, resultado.ok ? 'exito' : 'error');
        if (resultado.ok) {
            if (campoId.value === String(id)) {
                limpiarFormulario();
            }
            cargarIncidencias();
        }
    } catch {
        mostrarMensaje('No fue posible comunicarse con el servidor.', 'error');
    }
}

cargarIncidencias();
