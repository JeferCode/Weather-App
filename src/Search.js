import { location, convertData, metricaDeMedida } from "./data.js";
import { showdataToggle } from "./UI/start.js";
import { obtainImg } from "./UI/img.js";

export async function data(lugar, metric) {
    try {
        let value = lugar;
        if (value !== "") {
            let dat = await Search(value, metric);
            let imagen = await obtainImg(dat.dataJson.icon)
            showdataToggle(dat.dataJson, dat.metrica.letra, imagen)
        } else {
            throw new Error("nesecitas un lugar")
        }
    } catch (error) {
        alert(error)
    }
}


async function Search(value, metric) {
    let metrica = metricaDeMedida(metric)
    let data = await location(value, metrica.location)
    let dataJson = await convertData(data)
    return {dataJson, metrica};
}