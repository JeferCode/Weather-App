const container = document.getElementById("img-container");
const img = document.getElementById("img");


export async function obtainImg(imgParameter) {
    let imagen = await import(`../img/${imgParameter}.jpg`);
    return imagen.default
}

export async function obtainIcon(iconParameter) {
    let icon = await import(`../icon/${iconParameter}.jpg`);
    return icon.default
}

//poner icono bajo el nombre, y una imagen grande debajo de la informacion.