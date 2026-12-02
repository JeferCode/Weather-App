import "./styles.css";

async function location(lugar) {
    let data = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${lugar}/2025-01-07/`)
    let dataJson = await data.json();
    console.log(dataJson)
    console.log(dataJson.days[0].datetime)
    console.log(dataJson.days[0].temp)
    console.log(dataJson.days[0].tempmax)
    console.log(dataJson.days[0].tempmin)
    console.log(dataJson.days[0].feelslike)
    console.log(dataJson.days[0].precipprob)
    console.log(dataJson.days[0].humidity)
    console.log(dataJson.days[0].conditions)
    console.log(dataJson.days[0].icon)
    console.log(dataJson.days[0].windspeed)
}

location("pitalito")


