import "./styles.css";
import "./Unidad.js";
const formBusqueda = document.getElementById("form-busqueda")
import { toggle, botonUnidad } from "./Unidad.js";
import { data } from "./Search.js";
const inputSearch = document.getElementById("search")
import { showdataToggle } from "./UI/start.js";
import "./UI/img.js";



formBusqueda.addEventListener("submit", async (event) => {
    event.preventDefault()
    let datos  = await data(inputSearch.value, botonUnidad.dataset.actual);
    inputSearch.value = "";
})

botonUnidad.addEventListener("click", ()=>{
    toggle();
    data(inputSearch.value, botonUnidad.dataset.actual);
})



