const containerContent = document.getElementById("container-content");

export async function content(parameter) {
    let data = await parameter;
    const container = document.createElement("section");
    container.innerHTML = `<div class="address">${data.address}</div>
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