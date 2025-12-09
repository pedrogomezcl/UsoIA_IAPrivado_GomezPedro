console.log("Prueba en consola!");
// TESTS DEL DESAFÍO 1
function assert(cond, msg) {
  if (!cond) throw new Error("❌ " + msg);
}

// Aquí deberá estar tu función:
// function doblar(n) { ... }

//Función con parámetros y con retorno
function doblar(n){
    return n*2;
}

assert(doblar(2) === 4, "doblar(2) debe ser 4");
assert(doblar(10) === 20, "doblar(10) debe ser 20");
assert(doblar(-3) === -6, "doblar(-3) debe ser -6");

console.log("✅ Todos los tests del Desafío 1 pasaron.");

