const container = document.getElementById("img-container");
const img = document.getElementById("img");


export async function obtainImg(imgParameter) {
    let imagen = await import(`../img/${imgParameter}.jpg`);
    img.src = imagen.default;
}