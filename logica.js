// Esta es la capa de la logica del negocio
//Aqui se realizan los calculos y se procesa la informacion
//Es el intermediario entre la capa de presentacio y la de datos


function sumar (){
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    let resultado = obtenerResultado(a, b);

    document.getElementById("Resultado").innerText = "Resultado: " + resultado;
    
}