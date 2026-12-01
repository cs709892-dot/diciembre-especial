
// Mensajes para Abigail

const mensajes = [
    {
        titulo: "Un diciembre especial",
        mensaje: "quiero empezar este mes recordándote lo especial que eres para mí, espero sacarte una sonrisita cada día con este pequeño detalle ❤️"
    },
    {
        titulo: "Tu linda sonrisa",
        mensaje: "si hay algo que me encanta de ti es tu sonrisa, espero que hoy tengas muchos motivos para sonreír"
    },
    {
        titulo: "Una canción para ti",
        mensaje: "hay canciones que me hacen pensar en ti y que expresan cosas que a veces no sé cómo decirte"
    },
    {
        titulo: "Mi pendejita favorita",
        mensaje: "sé que a veces te hago molestar pero sabes cómo soy jajaja, te quiero muchísimo"
    },
    {
        titulo: "Tu linda voz",
        mensaje: "no sabes lo feliz que me hace escuchar tu linda voz, podría escucharte hablar durante horas"
    },
    {
        titulo: "Un pequeño recordatorio",
        mensaje: "nunca olvides lo increíble que eres y todo lo que puedes conseguir"
    },
    {
        titulo: "Un abracito",
        mensaje: "hoy te mando un abrazo enorme de esos que no dan ganas de soltar"
    },
    {
        titulo: "Te admiro",
        mensaje: "admiro mucho lo que te esfuerzas por cumplir tus metas, espero que consigas todo lo que deseas"
    },
    {
        titulo: "Pensando en ti",
        mensaje: "hoy solo quería recordarte que hay alguien que piensa mucho en ti"
    },
    {
        titulo: "Cuídate mucho",
        mensaje: "sé que pasas ocupada y tienes muchas cosas que hacer, pero no olvides descansar y cuidarte mucho"
    },
    {
        titulo: "Una pequeña confesión",
        mensaje: "no tienes idea de cuánto puede alegrarme un simple mensajito tuyo"
    },
    {
        titulo: "Mi deseo",
        mensaje: "me gustaría compartir más momentos contigo y seguir conociendo esa linda personita que eres"
    },
    {
        titulo: "Una salida pendiente",
        mensaje: "vale por una salida a comer algo rico y conversar de cualquier tontería jajaja"
    },
    {
        titulo: "Lo bonito de conocerte",
        mensaje: "me alegra mucho haberte conocido y haber compartido momentos tan bonitos contigo"
    },
    {
        titulo: "Tus ocurrencias",
        mensaje: "me encanta tu forma de ser, hasta cuando te enojas conmigo jajaja"
    },
    {
        titulo: "Para tus días difíciles",
        mensaje: "cuando tengas un mal día recuerda que puedes contar conmigo si necesitas hablar"
    },
    {
        titulo: "Algo que me encanta",
        mensaje: "me encanta cuando me cuentas tus cosas por más pequeñas que sean"
    },
    {
        titulo: "Nuestra confianza",
        mensaje: "espero que poco a poco podamos recuperar esa confianza tan bonita que teníamos antes"
    },
    {
        titulo: "Un plan contigo",
        mensaje: "una tarde de películas, comida rica y muchas risas contigo sería un bonito plan"
    },
    {
        titulo: "Nunca lo olvides",
        mensaje: "mereces cosas bonitas, personas sinceras y muchísimos momentos felices"
    },
    {
        titulo: "Verte feliz",
        mensaje: "una de mis cosas favoritas es saber que estás bien y verte feliz"
    },
    {
        titulo: "Gracias por ser tú",
        mensaje: "gracias por tus ocurrencias y por esos pequeños momentos que me hacen tan feliz"
    },
    {
        titulo: "Un deseo navideño",
        mensaje: "deseo que esta Navidad esté llena de cosas bonitas para ti y para toda tu familia"
    },
    {
        titulo: "Feliz Navidad, mi niña",
        mensaje: "quizás no encuentre las palabras perfectas para decirte cuánto te quiero, pero espero que estos 24 días te hayan demostrado un poquito de todo el cariño que te tengo, gracias por ser esa personita tan especial para mí, feliz Navidad mi linda Abigail ❤️"
    }
];

// Obtener la fecha de Ecuador

function obtenerFecha() {
    const fecha = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Guayaquil",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const partes = {};

    fecha.forEach(parte => {
        partes[parte.type] = parte.value;
    });

    return `${partes.year}-${partes.month}-${partes.day}`;
}

// Elementos del HTML

const calendario = document.getElementById("calendario");
const ventana = document.getElementById("ventana");
const cerrar = document.getElementById("cerrar");

// Verificar si el día está disponible

function disponible(dia) {
    const fechaPuerta = `2026-12-${String(dia).padStart(2, "0")}`;

    return obtenerFecha() >= fechaPuerta;
}

// Crear las 24 puertas

function crearCalendario() {

    calendario.innerHTML = "";

    for (let dia = 1; dia <= 24; dia++) {

        const puerta = document.createElement("button");

        puerta.classList.add("puerta");

        if (disponible(dia)) {
            puerta.classList.add("disponible");
        } else {
            puerta.classList.add("bloqueada");
        }

        puerta.innerHTML = `
            <span class="numero">${dia}</span>
            <span class="icono">
                ${disponible(dia) ? "🎁" : "🔒"}
            </span>
        `;

        puerta.addEventListener("click", function () {
            abrirPuerta(dia);
        });

        calendario.appendChild(puerta);
    }
}

// Abrir las sorpresas

function abrirPuerta(dia) {

    document.getElementById("numeroDia").textContent =
        dia + " de diciembre";

    document.getElementById("sorpresa").innerHTML = "";

    if (disponible(dia)) {

        document.getElementById("tituloDia").textContent =
            mensajes[dia - 1].titulo;

        document.getElementById("mensajeDia").textContent =
            mensajes[dia - 1].mensaje;

    } else {

        document.getElementById("tituloDia").textContent =
            "Todavía no, mi niña 🔒";

        document.getElementById("mensajeDia").textContent =
            "Esta sorpresita estará disponible el " +
            dia + " de diciembre, ten un poquito de paciencia ❤️";
    }

    ventana.classList.add("activa");
}

// Cerrar la ventana

cerrar.addEventListener("click", function () {
    ventana.classList.remove("activa");
});

ventana.addEventListener("click", function (evento) {
    if (evento.target === ventana) {
        ventana.classList.remove("activa");
    }
});

// Contador para Navidad

function actualizarContador() {

    const hoy = new Date(obtenerFecha() + "T00:00:00Z");
    const navidad = new Date("2026-12-25T00:00:00Z");

    const diferencia = navidad - hoy;

    const dias = Math.ceil(diferencia / 86400000);

    const contador = document.getElementById("contador");

    if (dias > 0) {
        contador.textContent =
            "🎄 Faltan " + dias + " días para Navidad ❤️";
    } else {
        contador.textContent =
            "🎄 ¡Feliz Navidad, mi linda Abigail! ❤️";
    }
}

// Crear nieve animada

function crearNieve() {

    const nieve = document.getElementById("nieve");

    for (let i = 0; i < 45; i++) {

        const copo = document.createElement("span");

        copo.classList.add("copo");

        copo.textContent = "❄";

        copo.style.left = Math.random() * 100 + "%";

        copo.style.fontSize =
            Math.random() * 15 + 8 + "px";

        copo.style.animationDuration =
            Math.random() * 8 + 5 + "s";

        copo.style.animationDelay =
            Math.random() * -10 + "s";

        copo.style.opacity = Math.random();

        nieve.appendChild(copo);
    }
}

// Iniciar el calendario

crearCalendario();
actualizarContador();
crearNieve();

// Actualizar automáticamente la fecha

setInterval(function () {
    crearCalendario();
    actualizarContador();
}, 60000);
