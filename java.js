let estudiantes = [
    {
        nombre: "Ramiro",
        apellido: "Lopez Gette"
    },
    {
        nombre: "Nahuel",
        apellido: "Diaz"
    },
    {
        nombre: "Maximo Kay",
        apellido: "Uriguen Enemark"
    }

]

let boton = document.querySelector('#infoEstudiantes')
let parrafo = document.querySelector('#nombres')
boton.onclick = function(){
    for (let i = 0; i < estudiantes.length; i++){
        parrafo.textContent += `El estudiante ${estudiantes[i].nombre} ${estudiantes[i].apellido}, `
    }
}