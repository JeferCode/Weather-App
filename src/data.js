import { format } from "date-fns"

export async function location(lugar, date) {

    try {
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${lugar}/${date}/`
        const data = await fetch(url)
        if (data.ok) {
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
        } else {
            throw new Error("la llamada a la api fallo.")
        }
    } catch (error) {
        console.error(error)
    }
}

export function obtainDate() {
    let date = format(new Date(), "yyyy-MM-dd");
    return date;
}