const containerContent = document.getElementById("container-content");
const botonUnidad = document.getElementById("unidad-temperatura");

export async function content(parameter, imagen) {
    const data = await parameter;
    const img = await imagen;
    console.log(img)
    const container = document.createElement("section");
    container.innerHTML = `<div class="address"><h2 class="lugar">${data.address}</h2> <img id="img" src="${img}" width="100px"></div>
    <div class="temp"> temperatura: ${data.temp}</div>
    <div class="tempmax">temperatura maxima: ${data.tempmax}</div>
    <div class="tempmin">temperatura minima: ${data.tempmin}</div>
    <div class="feelslike">sensacion termica: ${data.feelslike}</div>
    <div class="precipprob">probavilidad de precipitacion: ${data.precipprob}</div>
    <div class="humidity">humedad: ${data.humidity}</div>
    <div class="conditions">condiciones: ${data.conditions}</div>
    <div class="icon">${data.icon}</div>
    <div class="windspeed">velicidad del viento: ${data.windspeed}</div>`

    containerContent.append(container)
}


export function showdata(data) {
    containerContent.innerHTML = "";
    content(data);
}

export function showdataToggle(data, letra, imagen) {
    console.log(letra)
    containerContent.innerHTML = "";
    botonUnidad.textContent = `${letra}`
    content(data, imagen);
}

export function showLeter(letra) {
    botonUnidad.textContent = `${letra}`
}
