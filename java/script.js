
// ELEMENTOS DEL HTML

let canciones = document.querySelectorAll(".music-card");

let buscador = document.getElementById("buscador");

let titulo = document.getElementById("song-title");
let artista = document.getElementById("song-artist");

let botonPrincipal = document.getElementById("play-main");

let progreso = document.getElementById("progress");

let tiempoActual = document.getElementById("current-time");
let duracion = document.getElementById("duration");

let listaFavoritos = document.getElementById("lista-favoritos");

let sinResultados = document.getElementById("sin-resultados");


// VARIABLES

let cancionActual = null;

let indiceActual = -1;

let reproduciendo = false;

let segundos = 0;

let duracionCancion = 210;

let intervalo = null;

let favoritos = [];


// FUNCIONES AUXILIARES

function formatoTiempo(segundos) {

    let minutos = Math.floor(segundos / 60);

    let restantes = segundos % 60;

    return minutos + ":" + String(restantes).padStart(2, "0");

}


// SELECCIONAR UNA CANCIÓN

function seleccionarCancion(indice) {

    if (indice < 0 || indice >= canciones.length) {
        return;
    }

    detenerProgreso();

    indiceActual = indice;

    cancionActual = canciones[indice];

    let nombre = cancionActual.dataset.title;

    let autor = cancionActual.dataset.artist;

    titulo.textContent = nombre;

    artista.textContent = autor;

    document.getElementById("mini-cover").textContent =
        String(indice + 1).padStart(2, "0");

    segundos = 0;

    progreso.style.width = "0%";

    tiempoActual.textContent = "0:00";

    duracion.textContent = formatoTiempo(duracionCancion);

    reproduciendo = true;

    botonPrincipal.textContent = "Ⅱ";

    iniciarProgreso();

}


// REPRODUCIR Y PAUSAR

function cambiarReproduccion() {

    if (cancionActual === null) {

        seleccionarCancion(0);

        return;

    }

    if (reproduciendo) {

        reproduciendo = false;

        botonPrincipal.textContent = "▶";

        detenerProgreso();

    } else {

        reproduciendo = true;

        botonPrincipal.textContent = "Ⅱ";

        iniciarProgreso();

    }

}


// SIMULAR EL PROGRESO DE LA CANCIÓN

function iniciarProgreso() {

    detenerProgreso();

    intervalo = setInterval(function() {

        segundos++;

        let porcentaje = (segundos / duracionCancion) * 100;

        progreso.style.width = porcentaje + "%";

        tiempoActual.textContent = formatoTiempo(segundos);

        if (segundos >= duracionCancion) {

            siguienteCancion();

        }

    }, 1000);

}


// DETENER EL PROGRESO

function detenerProgreso() {

    clearInterval(intervalo);

    intervalo = null;

}


// SIGUIENTE CANCIÓN

function siguienteCancion() {

    let siguiente = (indiceActual + 1) % canciones.length;

    seleccionarCancion(siguiente);

}


// CANCIÓN ANTERIOR

function anteriorCancion() {

    let anterior = indiceActual - 1;

    if (anterior < 0) {

        anterior = canciones.length - 1;

    }

    seleccionarCancion(anterior);

}


// BOTONES DEL REPRODUCTOR

botonPrincipal.addEventListener("click", cambiarReproduccion);

document.getElementById("next").addEventListener("click", siguienteCancion);

document.getElementById("previous").addEventListener("click", anteriorCancion);


// BOTONES DE CADA CANCIÓN

canciones.forEach(function(cancion, indice) {

    let botonPlay = cancion.querySelector(".play-button");

    let botonLike = cancion.querySelector(".like-button");


    // REPRODUCIR CANCIÓN

    botonPlay.addEventListener("click", function() {

        seleccionarCancion(indice);

    });


    // AGREGAR A FAVORITOS

    botonLike.addEventListener("click", function() {

        let nombre = cancion.dataset.title;

        if (favoritos.includes(nombre)) {

            favoritos = favoritos.filter(function(item) {

                return item !== nombre;

            });

            botonLike.classList.remove("liked");

            botonLike.textContent = "♡";

        } else {

            favoritos.push(nombre);

            botonLike.classList.add("liked");

            botonLike.textContent = "♥";

        }

        mostrarFavoritos();

    });

});


// MOSTRAR FAVORITOS

function mostrarFavoritos() {

    listaFavoritos.innerHTML = "";

    if (favoritos.length === 0) {

        listaFavoritos.innerHTML =
            '<p class="favorite-empty">Todavía no tienes canciones favoritas.</p>';

        return;

    }

    favoritos.forEach(function(nombre) {

        let cancion = Array.from(canciones).find(function(elemento) {

            return elemento.dataset.title === nombre;

        });

        if (!cancion) return;

        let fila = document.createElement("div");

        fila.classList.add("favorite-row");

        fila.innerHTML = `
            <span>${nombre} - ${cancion.dataset.artist}</span>
            <button type="button" aria-label="Quitar de favoritos">×</button>
        `;

        fila.querySelector("button").addEventListener("click", function() {

            favoritos = favoritos.filter(function(item) {

                return item !== nombre;

            });

            let boton = cancion.querySelector(".like-button");

            boton.classList.remove("liked");

            boton.textContent = "♡";

            mostrarFavoritos();

        });

        listaFavoritos.appendChild(fila);

    });

}


// BUSCADOR

buscador.addEventListener("input", function() {

    let texto = buscador.value.toLowerCase().trim();

    let resultados = 0;

    canciones.forEach(function(cancion) {

        let nombre = cancion.dataset.title.toLowerCase();

        let autor = cancion.dataset.artist.toLowerCase();

        let genero = cancion.dataset.genre.toLowerCase();

        let coincide =
            nombre.includes(texto) ||
            autor.includes(texto) ||
            genero.includes(texto);

        cancion.style.display = coincide ? "" : "none";

        if (coincide) {

            resultados++;

        }

    });

    sinResultados.style.display =
        resultados === 0 ? "block" : "none";

});


// NAVEGACIÓN ACTIVA

let enlaces = document.querySelectorAll(".menu-link");

enlaces.forEach(function(enlace) {

    enlace.addEventListener("click", function() {

        enlaces.forEach(function(elemento) {

            elemento.classList.remove("active");

        });

        this.classList.add("active");

    });

});
