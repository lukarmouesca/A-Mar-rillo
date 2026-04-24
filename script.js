const disco = document.getElementById("disco");

let activo = false;

disco.addEventListener("click", () => {
    activo = !activo;

    if (activo) {
        disco.classList.add("activo");
    } else {
        disco.classList.remove("activo");
    }
});