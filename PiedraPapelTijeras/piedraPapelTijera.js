var posibilidades = ["piedra", "papel", "tijera"];
//    //

// Variables globales para el estado del juego
let nombreJugador = "";
let numPartidasTotal = 0;
let numPartidasActual = 0;
let opcionJugadorSeleccionada = 0; // Índice de la opción seleccionada por el jugador

// Referencias a elementos clave para fácil acceso
const inputNombre = document.querySelector("input[name='nombre']");
const inputPartidas = document.querySelector("input[name='partidas']");
const btnJugar = document.querySelector(".btn-primary");
const btnYa = document.querySelector("#central-action button");
const btnReset = document.querySelector(".btn-reset");
const imagenesJugador = document.querySelectorAll("#jugador img");

// --- Configuración de la aplicación (función principal de inicio) ---
document.addEventListener("DOMContentLoaded", () => {
    configurarApp();
    inicializarOpcionesJugador(); // <-- Llamada específica para asegurar la inicialización de imágenes
});

function inicializarOpcionesJugador() {
    // 2. Asignar evento a las imágenes del jugador
    imagenesJugador.forEach((img, index) => {
        if (index < posibilidades.length) {
            const nombreOpcion = posibilidades[index];
            // Aseguramos que la ruta de la imagen se establece correctamente
            img.src = `img/${nombreOpcion}Jugador.png`; 
            img.alt = nombreOpcion; 

            // Asignar el evento para seleccionar la opción
            img.addEventListener("click", () => seleccionarOpcion(index));
        }
    });

    // Inicializar el estilo de la primera opción como 'seleccionado'
    if (imagenesJugador.length > 0) {
        // Al inicio, la opción por defecto es la 0 (piedra)
        seleccionarOpcion(0); 
    }
}

function configurarApp() {
    // 1. Asignar evento al botón ¡JUGAR!
    btnJugar.addEventListener("click", comenzarPartida);

    // 3. Asignar evento al botón ¡YA!
    btnYa.addEventListener("click", realizarTirada);

    // 4. Asignar evento al botón RESET
    btnReset.addEventListener("click", resetApp);
    
    // Desactivar el botón ¡YA! al inicio, ya que el juego no ha comenzado
    btnYa.disabled = true;
}

// --- Comienzo de partida ---

function validarNombre(nombre) {
    return nombre.length > 3 && isNaN(parseInt(nombre[0]));
}

function validarPartidas(partidas) {
    return parseInt(partidas) > 0;
}

function comenzarPartida() {
    nombreJugador = inputNombre.value.trim();
    numPartidasTotal = parseInt(inputPartidas.value);

    const nombreValido = validarNombre(nombreJugador);
    const partidasValidas = validarPartidas(numPartidasTotal);

    // Limpiar clase de campos previamente
    inputNombre.classList.remove("fondoRojo");
    inputPartidas.classList.remove("fondoRojo");

    let camposIncorrectos = false;

    // Comprobaciones y aplicación de "fondoRojo"
    if (!nombreValido) {
        inputNombre.classList.add("fondoRojo");
        camposIncorrectos = true;
    }
    
    if (!partidasValidas) {
        inputPartidas.classList.add("fondoRojo");
        camposIncorrectos = true;
    }

    // Si ambos campos son válidos
    if (!camposIncorrectos) {
        // Eliminar fondoRojo
        inputNombre.classList.remove("fondoRojo");
        inputPartidas.classList.remove("fondoRojo");

        // Desactivar campos de texto
        inputNombre.disabled = true;
        inputPartidas.disabled = true;
        
        // Desactivar el botón JUGAR y activar el botón YA
        btnJugar.disabled = true;
        btnYa.disabled = false;
        
        // Volcar valor de total de partidas
        document.getElementById("total").textContent = numPartidasTotal;
        numPartidasActual = 0;
        document.getElementById("actual").textContent = numPartidasActual;

        // Mostrar un mensaje de inicio de partida en el historial
        agregarResultadoAlHistorial(`🎉 ¡${nombreJugador}, la partida ha comenzado!`);
    }
}

// --- Elección y tirada ---

function seleccionarOpcion(indiceOpcion) {
    opcionJugadorSeleccionada = indiceOpcion;

    imagenesJugador.forEach((img, index) => {
        if (index === indiceOpcion) {
            img.classList.add("seleccionado");
            img.classList.remove("noSeleccionado");
        } else {
            img.classList.add("noSeleccionado");
            img.classList.remove("seleccionado");
        }
    });
}

function generarOpcionMaquina() {
    return Math.floor(Math.random() * posibilidades.length);
}

function calcularResultado(opcionJugador, opcionMaquina) {
    const n = posibilidades.length;

    if (opcionJugador === opcionMaquina) {
        return "Empate";
    }
    
    if (opcionJugador === (opcionMaquina + 1) || 
        (opcionJugador === 0 && opcionMaquina === n - 1)) { 
        return "Gana el jugador";
    } 
    
    return "Gana la máquina";
}

function realizarTirada() {
    // Verificar si se ha alcanzado el límite de partidas
    if (numPartidasActual >= numPartidasTotal) {
         // Deshabilitar el botón YA si ya se alcanzó el límite
         btnYa.disabled = true;
         agregarResultadoAlHistorial("🛑 Límite de partidas alcanzado. ¡Pulsa RESET! 🛑");
         alert("Has alcanzado el número máximo de partidas. ¡Pulsa RESET para comenzar de nuevo!");
         return;
    }

    // 1. Generar opción aleatoria para la máquina
    const opcionMaquina = generarOpcionMaquina();
    const nombreOpcionMaquina = posibilidades[opcionMaquina];
    
    // 2. Poner imagen en el div de la máquina
    const imgMaquina = document.querySelector("#maquina img");
    imgMaquina.src = `img/${nombreOpcionMaquina}Ordenador.png`; 

    // 3. Sumar una partida
    numPartidasActual++;
    document.getElementById("actual").textContent = numPartidasActual;

    // 4. Comprobar el resultado
    const resultado = calcularResultado(opcionJugadorSeleccionada, opcionMaquina);
    let mensajeResultado = "";

    // 5. Mostrar resultado en el historial
    if (resultado === "Gana el jugador") {
        mensajeResultado = `🏆 Gana ${nombreJugador} (${posibilidades[opcionJugadorSeleccionada]} vs. ${nombreOpcionMaquina})`;
    } else if (resultado === "Gana la máquina") {
        mensajeResultado = `🤖 Gana la máquina (${posibilidades[opcionJugadorSeleccionada]} vs. ${nombreOpcionMaquina})`;
    } else { // Empate
        mensajeResultado = `🤝 Empate (${posibilidades[opcionJugadorSeleccionada]} vs. ${nombreOpcionMaquina})`;
    }

    agregarResultadoAlHistorial(mensajeResultado);
    
    // Si la última tirada fue la máxima, deshabilitar YA y alertar
    if (numPartidasActual >= numPartidasTotal) {
         btnYa.disabled = true;
         agregarResultadoAlHistorial("🛑 Límite de partidas alcanzado. ¡Pulsa RESET! 🛑");
    }
}

// --- Historial de partidas y Reset ---

function agregarResultadoAlHistorial(mensaje) {
    const ulHistorial = document.getElementById("historial");
    const li = document.createElement("li");
    li.innerHTML = mensaje; 
    ulHistorial.appendChild(li);
}

function resetApp() {
    // Volver a activar campos de texto y botón JUGAR
    inputNombre.disabled = false;
    inputPartidas.disabled = false;
    btnJugar.disabled = false; 

    // Desactivar botón ¡YA!
    btnYa.disabled = true;

    // Dejar a "0" las partidas introducidas y mantener el nombre
    inputPartidas.value = 0;
    
    // Volver a poner a 0 los contadores
    numPartidasTotal = 0;
    numPartidasActual = 0;
    document.getElementById("actual").textContent = 0;
    document.getElementById("total").textContent = 0;

    // Quitar fondos rojos (si los había)
    inputNombre.classList.remove("fondoRojo");
    inputPartidas.classList.remove("fondoRojo");

    // Poner la imagen por defecto en la opción de la máquina
    document.querySelector("#maquina img").src = "img/defecto.png";

    // Mostrar mensaje "Nueva partida"
    agregarResultadoAlHistorial("--- Nueva partida ---");
}