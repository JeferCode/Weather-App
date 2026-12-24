const containerContent = document.getElementById("container-content");
const botonUnidad = document.getElementById("unidad-temperatura");

export async function content(parameter, imagen) {
    const data = await parameter;
    const img = await imagen;
    console.log(img)
    const container = document.createElement("section");
    container.innerHTML = `<div class="address"><h2 class="lugar">${data.address}</h2>
    <div class="temp"> temperatura: ${data.temp}
    <div class="feelslike">	Sensación térmica: ${data.feelslike}</div>
    <div class="conditions">condiciones: ${data.conditions}</div></div> 
    <div class="img"><img id="img" src="${img}" width="250px"></div></div></div>
    <div class="humidity">humedad: ${data.humidity}</div></div>
    <div class="windspeed">velicidad del viento: ${data.windspeed}</div>
    <div class="precipprob">probavilidad de precipitacion: ${data.precipprob}</div>`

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
