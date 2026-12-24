import { format } from "date-fns"
const carga = document.getElementById("carga");


export async function location(lugar, metrica) {

    try {
        carga.classList.remove("invisible")
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${lugar}?unitGroup=${metrica}`
        const data = await fetch(url)
        if (data.ok) {
            return data;
        } else {
            throw new Error("la llamada a la api fallo.")
        }
    } catch (error) {
        console.error(error)
        throw error;
    }finally{
        carga.classList.add("invisible")
    }
}

export function metricaDeMedida(boolean) {
    let metrica = boolean;
    if (metrica === true) {
        return {location: "us", letra: "F"}
    }else{
        return {location: "uk", letra: "C"}
    }
}

export async function convertData(data) {
    const dataJson = await data.json();
    console.log(dataJson)
    let address = dataJson.address;
    let temp = dataJson.currentConditions.temp;
    let feelslike = dataJson.currentConditions.feelslike;
    let conditions = dataJson.currentConditions.conditions;
    let icon = dataJson.currentConditions.icon;
    let humidity = dataJson.currentConditions.humidity;
    let windspeed = dataJson.currentConditions.windspeed;
    let precipprob = dataJson.currentConditions.precipprob;
    return { address, temp, feelslike, conditions, icon, humidity, windspeed, precipprob };
}


