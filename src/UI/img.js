const container = document.getElementById("img-container");
const img = document.getElementById("img");


async function ontainImg(imgParameter) {
    let imagen = await import(`../img/${imgParameter}.jpg`);
    console.log(imagen.default)
    img.src = imagen.default;
}

//el problema es que las imagenes en disk cuando se abren no funcian o por lo menos es la opinion paercia.

ontainImg("fog")