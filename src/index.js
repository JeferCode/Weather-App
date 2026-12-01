import "./styles.css";


async function location(lugar) {
    let data = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${lugar}/2025-01-07/`)
    let dataJson = await data.json();
    console.log(dataJson.days[0].temp)
}

location("pitalito")