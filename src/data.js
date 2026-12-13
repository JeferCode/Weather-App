import { format } from "date-fns"

export async function location(lugar, date, metrica) {

    try {
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${lugar}/${date}?unitGroup=${metrica}`
        const data = await fetch(url)
        if (data.ok) {
            return data;
        } else {
            throw new Error("la llamada a la api fallo.")
        }
    } catch (error) {
        console.error(error)
        throw error;
    }
}

//se establecio la funcionalidad de cambio de Celsius a Fahrenheit, falta poner el boton y conectarlo. 

export function metricaDeMedida(boolean) {
    let metrica = boolean;
    if (metrica === "true") {
        return {location: "us", letra: "F"}
    }else{
        return {location: "uk", letra: "C"}
    }
}

export async function convertData(data) {
    const dataJson = await data.json();
    console.log(dataJson)
    let address = dataJson.address;
    let temp = dataJson.days[0].temp;
    let tempmax = dataJson.days[0].tempmax;
    let tempmin = dataJson.days[0].tempmin;
    let feelslike = dataJson.days[0].feelslike;
    let precipprob = dataJson.days[0].precipprob;
    let humidity = dataJson.days[0].humidity;
    let conditions = dataJson.days[0].conditions;
    let icon = dataJson.days[0].icon;
    let windspeed = dataJson.days[0].windspeed;
    return { address, temp, tempmax, tempmin, feelslike, precipprob, humidity, conditions, icon, windspeed };
}


export function obtainDate() {
    let date = format(new Date(), "yyyy-MM-dd");
    return date;
}