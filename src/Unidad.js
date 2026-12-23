export const botonUnidad = document.getElementById("unidad-temperatura");
export let actual = true;


export function toggle() {
    if (actual === true) {
        actual = false
        return false;
    }else{
        actual = true
        return true;
    }
}

