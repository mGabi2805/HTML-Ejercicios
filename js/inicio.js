const boton = document.getElementById("boton");

boton.addEventListener("click",()=>{

          

   const nombre = document.getElementById("nombre").value;
    const salario_minimo = document.getElementById("salario_minimo").value;

    if(salario_minimo > 0 && salario_minimo < 3500000 ){
       console.log(`Hola ${nombre}`, "usted es de categoria A y debe pagar 5100")
    }else if(salario_minimo > 3500000 && salario_minimo < 6000000){
       console.log(`Hola ${nombre}`, "Usted es de categoria B y debe pagar 21500")
    }else if(salario_minimo > 6000000){
       console.log(`HOLA ${nombre}`, "Usted es de categoria C y debe pagar 52000")
    }



    

})