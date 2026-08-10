console.log("Prueba de correcto enrutado")




//prueba

// 1. Captura de datos con prompt() y conversión de tipos
const nombre = prompt("Por favor, ingresa tu nombre:");

// Usamos parseInt() porque la edad es un número entero
const edad = parseInt(prompt("¿Cuántos años tienes?"), 10);

// Usamos parseFloat() porque el presupuesto puede tener decimales
const presupuestoViaje = parseFloat(prompt("¿Cuál es tu presupuesto máximo para viajar (en USD)?"));

// 2. Procesamiento básico de los datos
const edadEnCincoAnios = edad + 5;

// 3. Mostrar resultados al usuario
// Salida en la consola del navegador
console.log("--- Datos Recopilados ---");
console.log("Nombre del usuario: " + nombre);
console.log("Edad actual: " + edad + " años (en 5 años tendrá: " + edadEnCincoAnios + ")");
console.log("Presupuesto de viaje: $" + presupuestoViaje.toFixed(2));

// Salida en una ventana emergente
alert("¡Hola, " + nombre + "!\n" +
      "Registramos que tienes " + edad + " años.\n" +
      "Tu presupuesto de $" + presupuestoViaje + " es ideal para buscar destinos.");
