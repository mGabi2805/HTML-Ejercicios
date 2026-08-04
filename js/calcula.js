const boton = document.getElementById("boton");

boton.addEventListener("click", () => {

  const  numero1 = Number (document.getElementById("numero1").value);
  const numero2 = Number (document.getElementById("numero2").value);
  const operacion  = document.getElementById("operacion").value;
  let resultado = 0;

  // switch
  switch (operacion) {
    case `+`:
       resultado= numero1+numero2;
       console.log(resultado);
       break;

      case `-`:
       resultado= numero1-numero2;
       console.log(resultado);
       break;

      case `*`:
       resultado = numero1*numero2;
       console.log(resultado);
       break;

      case `/`:
        if(numero2 != 0){
          resultado = numero1/numero2;
          console.log(resultado);
        }else{
          console.log(" No se puede dividir por 0")
        }
        break;

    default:
      console.log("La operacion seleccionada no existe")
      break;
  }

 
})