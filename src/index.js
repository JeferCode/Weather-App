import "./styles.css";
import { format } from "date-fns"
const btnSearch = document.getElementById("btn-submit")
const inputSearch = document.getElementById("search")

function obtainDate() {
    let date = format(new Date(), "yyyy-MM-dd");
    return date;
}

obtainDate()

async function location(lugar, date) {
    
    const data = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${lugar}/${date}/`)
    const dataJson = await data.json();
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

btnSearch.addEventListener("click", () => {
    let value = inputSearch.value;
    if (value !== "") {
        let date = obtainDate();
        let data = location(value, date)
    }
})



//location("pitalito")


