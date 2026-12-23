import "./styles.css";
import "./Unidad.js";
const formBusqueda = document.getElementById("form-busqueda")
import { toggle, botonUnidad } from "./Unidad.js";
import { data } from "./Search.js";
const inputSearch = document.getElementById("search")
import { showLeter } from "./UI/start.js";
import "./UI/img.js";
import { actual } from "./Unidad.js";
import { metricaDeMedida } from "./data.js";

let lugar = "";

formBusqueda.addEventListener("submit", async (event) => {
    event.preventDefault()
    lugar = inputSearch.value;
    let datos = await data(lugar, actual);
    inputSearch.value = "";
})

botonUnidad.addEventListener("click", () => {
    if (lugar !== "") {
        toggle();
        data(lugar, actual);
    }else{
        toggle();
        let letra = metricaDeMedida(actual);
        showLeter(letra.letra)
    }
})



