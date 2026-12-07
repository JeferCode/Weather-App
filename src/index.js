import "./styles.css";
import { location, obtainDate } from "./data.js";
const btnSearch = document.getElementById("btn-submit")
const inputSearch = document.getElementById("search")
import { showdata } from "./UI/start.js";


btnSearch.addEventListener("click", () => {
    let value = inputSearch.value;
    if (value !== "") {
        let date = obtainDate();
        let data = location(value, date).then(re => {
            const result = re;
            return result;
        })
        showdata(data)
        inputSearch.value = "";
    }
})


