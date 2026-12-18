
// ============================================
// CALENDARIO CIVICO PERMANENTE
// GENERAL VICENTE ANDA AGUIRRE
// ============================================

const meses = [
    "Enero", "Febrero", "Marzo", "Abril",
    "Mayo", "Junio", "Julio", "Agosto",
    "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

// Febrero tiene 28 días porque el calendario
// no está vinculado a ningún año.
const diasPorMes = [
    31, 28, 31, 30, 31, 30,
    31, 31, 30, 31, 30, 31
];

let mesActual = 0;


// ============================================
// BASE DE DATOS DE FECHAS FIJAS
// ============================================

// Formato: mes-dia
// Enero = 0, Febrero = 1, etc.

const fechasImportantes = {

    // ENERO
    "0-1": {
        titulo: "Año Nuevo",
        categoria: "Internacional",
        descripcion: "El 1 de enero se celebra el comienzo de un nuevo año. Representa renovación, esperanza y nuevos propósitos."
    },

    "0-24": {
        titulo: "Día Internacional de la Educación",
        categoria: "Internacional",
        descripcion: "Esta fecha destaca la importancia de la educación para construir sociedades pacíficas, justas e inclusivas."
    },

    "0-26": {
        titulo: "Día Mundial de la Educación Ambiental",
        categoria: "Internacional",
        descripcion: "Promueve la conciencia sobre el cuidado del ambiente y la responsabilidad de proteger la naturaleza."
    },


    // FEBRERO
    "1-12": {
        titulo: "Día de la Amazonía Ecuatoriana",
        categoria: "Nacional",
        descripcion: "Recuerda la exploración del río Amazonas por Francisco de Orellana en 1542 y destaca la riqueza natural y cultural de la región amazónica."
    },

    "1-14": {
        titulo: "Día del Amor y la Amistad",
        categoria: "Internacional",
        descripcion: "Fecha dedicada a expresar cariño, amistad y afecto hacia las personas importantes."
    },

    "1-21": {
        titulo: "Día Internacional de la Lengua Materna",
        categoria: "Internacional",
        descripcion: "Promueve la diversidad lingüística y la protección de las lenguas y culturas del mundo."
    },


    // MARZO
    "2-8": {
        titulo: "Día Internacional de la Mujer",
        categoria: "Internacional",
        descripcion: "Reconoce la lucha histórica de las mujeres por sus derechos, igualdad y participación en la sociedad."
    },

    "2-21": {
        titulo: "Día Internacional de los Bosques",
        categoria: "Internacional",
        descripcion: "Destaca la importancia de los bosques para la vida, la biodiversidad y el equilibrio ambiental."
    },

    "2-22": {
        titulo: "Día Mundial del Agua",
        categoria: "Internacional",
        descripcion: "Promueve el cuidado del agua y el acceso responsable a este recurso indispensable para la vida."
    },


    // ABRIL
    "3-7": {
        titulo: "Día Mundial de la Salud",
        categoria: "Internacional",
        descripcion: "Promueve la importancia de la salud y el bienestar de todas las personas."
    },

    "3-12": {
        titulo: "Fundación de Cuenca",
        categoria: "Nacional",
        descripcion: "El 12 de abril de 1557 se fundó Santa Ana de los Ríos de Cuenca, una de las ciudades históricas más importantes del Ecuador."
    },

    "3-13": {
        titulo: "Día del Maestro Ecuatoriano",
        categoria: "Nacional",
        descripcion: "Rinde homenaje a los docentes ecuatorianos y reconoce su importante labor en la formación de las nuevas generaciones."
    },

    "3-22": {
        titulo: "Día Internacional de la Madre Tierra",
        categoria: "Internacional",
        descripcion: "Invita a proteger el planeta, conservar los ecosistemas y promover un ambiente saludable."
    },


    // MAYO
    "4-1": {
        titulo: "Día Internacional del Trabajo",
        categoria: "Nacional e internacional",
        descripcion: "Reconoce los derechos de los trabajadores y las luchas históricas por mejores condiciones laborales."
    },

    "4-24": {
        titulo: "Batalla de Pichincha",
        categoria: "Nacional",
        descripcion: "El 24 de mayo de 1822 las fuerzas independentistas dirigidas por Antonio José de Sucre vencieron al ejército realista. Esta victoria fue fundamental para la independencia de Quito."
    },


    // JUNIO
    "5-1": {
        titulo: "Día del Niño",
        categoria: "Nacional",
        descripcion: "En Ecuador se dedica esta fecha a reconocer los derechos, la protección y el bienestar de los niños."
    },

    "5-5": {
        titulo: "Día Mundial del Medio Ambiente",
        categoria: "Internacional",
        descripcion: "Promueve la protección ambiental, la conservación de los recursos naturales y la participación ciudadana."
    },

    "5-21": {
        titulo: "Día Internacional del Yoga",
        categoria: "Internacional",
        descripcion: "Reconoce la práctica del yoga como una actividad que promueve el bienestar físico y mental."
    },


    // JULIO
    "6-11": {
        titulo: "Día Mundial de la Población",
        categoria: "Internacional",
        descripcion: "Invita a reflexionar sobre los desafíos demográficos y las necesidades de las poblaciones."
    },

    "6-24": {
        titulo: "Natalicio de Simón Bolívar",
        categoria: "Internacional",
        descripcion: "Recuerda el nacimiento de Simón Bolívar, destacado protagonista de los procesos de independencia sudamericanos."
    },

    "6-25": {
        titulo: "Fundación de Guayaquil",
        categoria: "Nacional",
        descripcion: "El 25 de julio se conmemora la fundación de Santiago de Guayaquil, ciudad de gran importancia histórica, económica y cultural."
    },


    // AGOSTO
    "7-10": {
        titulo: "Primer Grito de Independencia",
        categoria: "Nacional",
        descripcion: "El 10 de agosto de 1809 se produjo el movimiento revolucionario de Quito, acontecimiento fundamental del proceso independentista ecuatoriano."
    },

    "7-12": {
        titulo: "Día Internacional de la Juventud",
        categoria: "Internacional",
        descripcion: "Reconoce la participación de los jóvenes en el desarrollo de la sociedad."
    },


    // SEPTIEMBRE
    "8-8": {
        titulo: "Día Internacional de la Alfabetización",
        categoria: "Internacional",
        descripcion: "Destaca la importancia de la lectura y escritura como herramientas fundamentales para el aprendizaje."
    },

    "8-21": {
        titulo: "Día Internacional de la Paz",
        categoria: "Internacional",
        descripcion: "Promueve la convivencia pacífica, el respeto y la solidaridad entre los pueblos."
    },

    "8-26": {
        titulo: "Día de la Bandera del Ecuador",
        categoria: "Nacional",
        descripcion: "Rinde homenaje a la bandera tricolor ecuatoriana, símbolo de identidad, unidad e historia nacional."
    },


    // OCTUBRE
    "9-5": {
        titulo: "Día Mundial de los Docentes",
        categoria: "Internacional",
        descripcion: "Reconoce el trabajo de los maestros y su contribución a la educación."
    },

    "9-9": {
        titulo: "Independencia de Guayaquil",
        categoria: "Nacional",
        descripcion: "El 9 de octubre de 1820 Guayaquil proclamó su independencia del dominio español."
    },

    "9-12": {
        titulo: "Día de la Interculturalidad y Plurinacionalidad",
        categoria: "Nacional",
        descripcion: "En Ecuador se reconoce la diversidad cultural y la convivencia de los distintos pueblos y nacionalidades."
    },

    "9-31": {
        titulo: "Día del Escudo Nacional",
        categoria: "Nacional",
        descripcion: "Se recuerda la adopción oficial del escudo de armas del Ecuador como símbolo patrio."
    },


    // NOVIEMBRE
    "10-2": {
        titulo: "Día de los Difuntos",
        categoria: "Nacional",
        descripcion: "En Ecuador se recuerda a los seres queridos fallecidos. Es una fecha de tradición familiar y cultural, en la que se preparan alimentos tradicionales como la colada morada y las guaguas de pan."
    },

    "10-3": {
        titulo: "Independencia de Cuenca",
        categoria: "Nacional",
        descripcion: "El 3 de noviembre de 1820 Cuenca proclamó su independencia del dominio español."
    },

    "10-20": {
        titulo: "Día Mundial de la Infancia",
        categoria: "Internacional",
        descripcion: "Promueve la protección de los derechos y el bienestar de todos los niños."
    },


    // DICIEMBRE
    "11-6": {
        titulo: "Fundación de Quito",
        categoria: "Nacional",
        descripcion: "El 6 de diciembre se conmemora la fundación española de San Francisco de Quito, ocurrida en 1534."
    },

    "11-10": {
        titulo: "Día de los Derechos Humanos",
        categoria: "Internacional",
        descripcion: "Recuerda la Declaración Universal de los Derechos Humanos, proclamada en 1948."
    },

    "11-25": {
        titulo: "Navidad",
        categoria: "Internacional",
        descripcion: "Celebración cristiana que conmemora el nacimiento de Jesús y representa una época de unión, solidaridad y esperanza."
    },

    "11-31": {
        titulo: "Fin de Año",
        categoria: "Nacional e internacional",
        descripcion: "El 31 de diciembre se despide el año con tradiciones y celebraciones familiares y culturales."
    }

};


// ============================================
// CELEBRACIONES CON FECHA VARIABLE
// ============================================

const fechasVariables = {

    1: [
        {
            titulo: "Carnaval",
            regla: "Lunes y martes anteriores al Miércoles de Ceniza.",
            descripcion: "Celebración popular caracterizada por juegos, música, comparsas y expresiones culturales. En Ecuador tiene diversas tradiciones regionales."
        }
    ],

    4: [
        {
            titulo: "Día de la Madre",
            regla: "Segundo domingo de mayo.",
            descripcion: "Fecha dedicada a reconocer el amor, esfuerzo y dedicación de las madres."
        }
    ],

    5: [
        {
            titulo: "Día del Padre",
            regla: "Tercer domingo de junio.",
            descripcion: "Celebración dedicada a reconocer el cariño, apoyo y dedicación de los padres."
        }
    ]

};


// ============================================
// ELEMENTOS HTML
// ============================================

const nombreMes = document.getElementById("nombre-mes");
const contenedorDias = document.getElementById("dias-calendario");
const informacionFecha = document.getElementById("informacion-fecha");

const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");


// ============================================
// MOSTRAR CALENDARIO
// ============================================

function mostrarCalendario() {

    nombreMes.textContent = meses[mesActual];

    contenedorDias.innerHTML = "";

    for (let dia = 1; dia <= diasPorMes[mesActual]; dia++) {

        const botonDia = document.createElement("button");

        botonDia.textContent = dia;

        const clave = `${mesActual}-${dia}`;

        if (fechasImportantes[clave]) {

            botonDia.classList.add("fecha-importante");

            botonDia.title = fechasImportantes[clave].titulo;

        }

        botonDia.addEventListener("click", () => {

            mostrarInformacion(dia);

        });

        contenedorDias.appendChild(botonDia);

    }

    mostrarInformacionMes();

}


// ============================================
// MOSTRAR INFORMACIÓN DE UNA FECHA
// ============================================

function mostrarInformacion(dia) {

    const clave = `${mesActual}-${dia}`;

    const evento = fechasImportantes[clave];

    if (evento) {

        informacionFecha.innerHTML = `
            <h3>${dia} de ${meses[mesActual]}</h3>
            <h4>${evento.titulo}</h4>
            <p><strong>Categoría:</strong> ${evento.categoria}</p>
            <p>${evento.descripcion}</p>
        `;

    } else {

        informacionFecha.innerHTML = `
            <h3>${dia} de ${meses[mesActual]}</h3>
            <p>No hay un acontecimiento registrado para esta fecha.</p>
        `;

    }

}


// ============================================
// MOSTRAR FECHAS VARIABLES
// ============================================

function mostrarInformacionMes() {

    const celebraciones = fechasVariables[mesActual] || [];

    let contenido = `
        <h3>Fechas conmemorativas de ${meses[mesActual]}</h3>

        <p>
            Selecciona una fecha señalada en amarillo
            para consultar su información histórica.
        </p>
    `;

    if (celebraciones.length > 0) {

        contenido += `
            <div class="celebraciones-variables">
                <h4>Celebraciones con fecha variable</h4>
        `;

        celebraciones.forEach(evento => {

            contenido += `
                <article class="evento-variable">

                    <span class="etiqueta-variable">
                        FECHA VARIABLE
                    </span>

                    <h4>${evento.titulo}</h4>

                    <p><strong>Cuándo:</strong> ${evento.regla}</p>

                    <p>${evento.descripcion}</p>

                </article>
            `;

        });

        contenido += `</div>`;

    }

    informacionFecha.innerHTML = contenido;

}


// ============================================
// NAVEGACIÓN ENTRE MESES
// ============================================

function mesAnterior() {

    mesActual = (mesActual + 11) % 12;

    mostrarCalendario();

}

function mesSiguiente() {

    mesActual = (mesActual + 1) % 12;

    mostrarCalendario();

}

botonAnterior.addEventListener("click", mesAnterior);

botonSiguiente.addEventListener("click", mesSiguiente);


// ============================================
// NAVEGACIÓN CON TECLADO
// ============================================

document.addEventListener("keydown", function(evento) {

    if (
        evento.target.tagName === "INPUT" ||
        evento.target.tagName === "TEXTAREA" ||
        evento.target.isContentEditable
    ) {
        return;
    }

    if (evento.key === "ArrowLeft") {

        evento.preventDefault();
        mesAnterior();

    }

    if (evento.key === "ArrowRight") {

        evento.preventDefault();
        mesSiguiente();

    }

});


// ============================================
// INICIAR
// ============================================

mostrarCalendario();

console.log("Calendario Cívico ampliado correctamente.");

