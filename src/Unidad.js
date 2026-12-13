export const botonUnidad = document.getElementById("unidad-temperatura");


export function toggle() {
    if (botonUnidad.dataset.actual === "true") {
        botonUnidad.dataset.actual = "false";
        return false;
    }else{
        botonUnidad.dataset.actual = "true";
        return true;
    }
}

