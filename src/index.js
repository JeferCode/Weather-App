import "./styles.css";
import { location, obtainDate, convertData, metricaDeMedida } from "./data.js";
const btnSearch = document.getElementById("btn-submit")
const inputSearch = document.getElementById("search")
import { showdata } from "./UI/start.js";


btnSearch.addEventListener("click", async () => {
    try {
        let value = inputSearch.value;
        if (value !== "") {
            let metric = metricaDeMedida(false)
            console.log(metric)
            let date = obtainDate();
            let data = await location(value, date, metric)
            let dataJson = await convertData(data)
            showdata(dataJson)
            inputSearch.value = "";
        }else{
            throw new Error("nesecitas un lugar")
        }
    } catch (error) {
        alert(error)
    }

})


