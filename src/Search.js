import { location, obtainDate, convertData, metricaDeMedida } from "./data.js";
import { showdataToggle } from "./UI/start.js";
import { obtainImg } from "./UI/img.js";

export async function data(busqueda, metric) {
    try {
        let value = busqueda;
        if (value !== "") {
            let dat = await Search(value, busqueda, metric);
            showdataToggle(dat.dataJson, dat.metrica.letra)
            obtainImg(dat.dataJson.icon)
        } else {
            throw new Error("nesecitas un lugar")
        }
    } catch (error) {
        alert(error)
    }
}


async function Search(value, busqueda, metric) {
    let metrica = metricaDeMedida(metric)
    console.log(metrica)
    let date = obtainDate();
    let data = await location(value, date, metrica.location)
    let dataJson = await convertData(data)
    return {dataJson, metrica};
}