const form = document.querySelector(".hero-form");
const contenedorToast = document.getElementById('contenedor-toast');
let primeraInteraccion = true;

const cerrarToast = (id) => {
    const toast = document.getElementById(id);
    if (!toast) return;

    toast.classList.add('cerrando');
};

// FUNCIÓN: MOSTRAR TOAST
const agregarToast = ({ tipo, titulo, descripcion, autoCierre }) => {
    // Crear el nuevo toast
    const nuevoToast = document.createElement('div');

    // Agregar clases correspondientes
    nuevoToast.classList.add('toast');
    nuevoToast.classList.add(tipo);
    if (autoCierre) nuevoToast.classList.add('autoCierre');

    // Agregar id del toast
    const numeroAlAzar = Math.floor(Math.random() * 100);
    const fecha = Date.now();
    const toastId = fecha + numeroAlAzar;
    nuevoToast.id = toastId;

    // Iconos
    const iconos = {
        exito: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm10.03 4.97a.75.75 0 0 1 .011 1.05l-3.992 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.75.75 0 0 1 1.08-.022z" />
                </svg>`,
        error: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M11.46.146A.5.5 0 0 0 11.107 0H4.893a.5.5 0 0 0-.353.146L.146 4.54A.5.5 0 0 0 0 4.893v6.214a.5.5 0 0 0 .146.353l4.394 4.394a.5.5 0 0 0 .353.146h6.214a.5.5 0 0 0 .353-.146l4.394-4.394a.5.5 0 0 0 .146-.353V4.893a.5.5 0 0 0-.146-.353zM8 4c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995A.905.905 0 0 1 8 4zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                </svg>`,
        info: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
                </svg>`,
        warning: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                </svg>`,
    };

    // Plantilla del toast
    const toast = `
        <div class="contenido">
            <div class="icono">
                ${iconos[tipo]}
            </div>
            <div class="texto-notificacion"></div>
            <p class="titulo-notificacion">${titulo}</p>
            <p class="descripcion-notificacion">${descripcion}</p>
        </div>
        <button class="btn-cerrar">
            <div class="icono">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                </svg>
            </div>
        </button>
    `;

    // Agregar la plantilla al nuevo toast
    nuevoToast.innerHTML = toast;

    // Agregamos el nuevo toast al contenedor
    contenedorToast.appendChild(nuevoToast);

    // Función para manejar el cierre del toast
    const handleAnimacionCierre = (e) => {
        if (e.animationName === 'cierre') {
            nuevoToast.removeEventListener('animationend', handleAnimacionCierre);
            nuevoToast.remove();
        }
    };

    // Auto cerrar después de 5 segundos
    if (autoCierre) {
        setTimeout(() => cerrarToast(toastId), 5000);
    }

    // Agregamos event listener para detectar cuando termine la animación
    nuevoToast.addEventListener('animationend', handleAnimacionCierre);

    // Event listener para el botón cerrar
    const btnCerrar = nuevoToast.querySelector('.btn-cerrar');
    btnCerrar.addEventListener('click', () => {
        cerrarToast(toastId);
    });
};

// ========================================
// 🔵 INFO: Mostrar cuando empiece a llenar
// ========================================
/* const inputs = form.querySelectorAll('input, select');

inputs.forEach(input => {
    input.addEventListener('focus', () => {
        if (primeraInteraccion) {
            agregarToast({
                tipo: 'info',
                titulo: 'Info',
                descripcion: 'Recuerde llenar todas las casillas.',
                autoCierre: true
            });
            primeraInteraccion = false;
        }
    });
}); */

// ========================================
// 📝 SUBMIT: Validar y enviar formulario
// ========================================
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // ⚠️ VALIDACIÓN: Verificar campos vacíos
    const nombre = form.nombre.value.trim();
    const apellido = form.apellido.value.trim();
    const email = form.email.value.trim();
    const telefono = form.telefono.value.trim();
    const departamento = form.departamento.value;
    const empresa = form.empresa.value.trim();
    /* const privacyCheckbox = document.getElementById('privacy'); */

    // Validación de campos vacíos
    if (!nombre || !apellido || !email || !telefono || !departamento || !empresa) {
        agregarToast({ 
            tipo: 'warning', 
            titulo: 'Advertencia!', 
            descripcion: 'Es obligatorio llenar todas las casillas.',
            autoCierre: true 
        });
        return;
    }

    // Validación del checkbox
    /* if (!privacyCheckbox.checked) {
        agregarToast({ 
            tipo: 'warning', 
            titulo: 'Advertencia!', 
            descripcion: 'Debes aceptar la política de privacidad.',
            autoCierre: true 
        });
        return;
    } */

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        agregarToast({ 
            tipo: 'warning', 
            titulo: 'Advertencia!', 
            descripcion: 'Por favor ingresa un email válido.',
            autoCierre: true 
        });
        return;
    }

    // Validación de teléfono (solo números)
    const telefonoRegex = /^[0-9]{9,}$/;
    if (!telefonoRegex.test(telefono)) {
        agregarToast({ 
            tipo: 'warning', 
            titulo: 'Advertencia!', 
            descripcion: 'El teléfono debe tener al menos 9 dígitos.',
            autoCierre: true 
        });
        return;
    }

    // Preparar datos para enviar
    const formData = {
        nombre,
        apellido,
        email,
        telefono,
        departamento,
        empresa
    };

    try {
        // Enviar datos al servidor
        const res = await fetch("/save-lead", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });

        const data = await res.json();

        // ✅ ÉXITO
        if (res.ok) {
            agregarToast({ 
                tipo: 'exito', 
                titulo: 'Éxito!', 
                descripcion: 'Formulario enviado exitosamente.',
                autoCierre: true 
            });
            form.reset();
            primeraInteraccion = true;
        } else {
            // ❌ ERROR
            agregarToast({ 
                tipo: 'error', 
                titulo: 'Error!', 
                descripcion: 'Hubo un error al intentar procesar el formulario.',
                autoCierre: true 
            });
        }

    } catch (error) {
        console.error("Error:", error);
        agregarToast({ 
            tipo: 'error', 
            titulo: 'Error!', 
            descripcion: 'Hubo un error al intentar procesar el formulario.',
            autoCierre: true 
        });
    }
});