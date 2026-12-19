import "./styles.css";
import "./Unidad.js";
const btnSearch = document.getElementById("btn-submit")
import { toggle, botonUnidad } from "./Unidad.js";
import { data } from "./Search.js";
const inputSearch = document.getElementById("search")
import { showdataToggle } from "./UI/start.js";
import "./UI/img.js";



btnSearch.addEventListener("click", async () => {
    let datos  = await data(inputSearch.value, botonUnidad.dataset.actual);
})

botonUnidad.addEventListener("click", ()=>{
    toggle();
    data(inputSearch.value, botonUnidad.dataset.actual);
})



