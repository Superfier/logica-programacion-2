const prompt=require('prompt-sync')();


while(true){
    const entrada=prompt("Escribe la Temperatura en Celsius: ")    
    temperatura=parseFloat(entrada)

    if (!isNaN(temperatura)){
        break;

    }else{
        console.log("Debes ingrear un número válido.")
}}

let celsius=temperatura
let farenheit =(celsius*9/5)+32 
let kelvin = (celsius+273.15)

console.log("La temperatura en Farenheit: "+farenheit)
console.log("La temperatura en Kelvin: "+kelvin)


