console.log('Hola javascript desde main.js')

// COMENTARIO DE UNA LÍNEA

/* COMENTARIOS
DE
MULTIPLES
LÍNEAS */

// ALGORITMO

// ¿Cómo llegar a mi casa?
// 1. Tomar el bus
// 2. Pagar mi pasaje
// 3. Elijo mi siento
// 4. Espero llegar a mi dirección
// 5. Me bajo de bus
// 6. Me dirijo a mi casa

// TODO: Cúales son los pasos para prepara un ceviche

// Variables

// Sirven para guardan valores (numeros, nombres, estado civl, fechas, etc)

// Crear variables con "let" y "const"

// CONST - un valor fijo

const nombre = "Victor"
const apellido = "Villazón" // No se pueden modificar durante el programa
const edad = 20 // Si es modificable durante el programa

// edad = 25 // ❌ Uncaught TypeError: Assignment to constant variable.
// const hola //  ❌ declarations must be initialized.

// LET - un valor que puede cambiar

let puntos = 0
console.log(puntos)

puntos = 10
console.log(puntos)

puntos = puntos + 5
console.log(puntos)

// REGLA: Siempre usen const al principio y después si necesitan cambiar el valor, cámbienlo por let.

// Variables sin valores

let contenido
console.log(contenido) // undefined

// Cómo nombrarlas: buenos nombres

// Reglas:
// 1. Siempre empiezan con letras, _ o $
const precio = 22.90
const _subtotal = 199.90
const $subtotal = 199.90
// 2. No deben contener espacio ni guiones
// const precio total = 222 // ❌
// const precio-total = 222 // ❌
// 3. No debemos usar palabras resevadas
// const let = 999 // ❌
// const const = 999 // ❌
// const class = 999 // ❌
// const void = '0aa'
// 4. Sí distingue mayúsculas y minúsculas
const miEdad = 90
const MiEdad = 40

// TIP: Por convención, los nombres de variables se escriben en camelCase (la primera palabra va en minúscula y las demás empeizan con máyuscula) Ejemplo: precioConDescuento o nombreCompleto

// CONSEJO: Eviten poner nombres muy cortos que no expliquen para que sirve la variable
const x = 3.1415  // PI
const p = 34.78   // precioUnitario

// TODO: Crea las variables que faltan y muestra el resultado.
// 1. Una constante con el nombre de un producto.
// 2. Una constante con su precio.
// 3. Una variable "stock" con 10 unidades.
// 4. Se venden 3: resta 3 al stock y muéstralo.
const producto = "Polo";

// TIPOS DE DATOS

// Tipos de datos primitvos básicos

// 1. Number (números)
// Ejemplo: 123, 34.59, -67

console.log(20)
console.log(typeof 20) // number
console.log(123)
console.log(typeof 123) // number
console.log(34.59)
console.log(typeof 34.59) // number
console.log(-67)
console.log(typeof -67) // number
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.MIN_SAFE_INTEGER)

// 2. String (texto)
console.log("Victor")
console.log(typeof "Victor") // string
console.log('Victor')
console.log(typeof 'Victor') // string

// 3. Boolean (verdadero (true) o falso (false))
console.log(true)
console.log(typeof true) // boolean
console.log(false)
console.log(typeof false) // boolean

// 4. undefined, no tiene valor aún y lo define el motor de js
let z // Estoy declarando una variable
console.log(z) // undefined

// 5. null, intencionalmente está vacío
let miVariable = null
console.log(miVariable)

// 6. bigint, son números enteros de gran tamaño
const numeroGrande = 12345678901234567890n
console.log(numeroGrande)

// 7. symbol, identificadore únicos
const id = Symbol("id")
const otroId = Symbol("id")

console.log(id === otroId) // false

// Cambiar el tipo de un dato

const cantidad = "3" // Puede llegar desde un formulario
const precioUnitario = 20

console.log(cantidad * precioUnitario) // 60  ???
console.log(cantidad + precioUnitario) // 320 ???
console.log(Number(cantidad) + Number(precioUnitario)) // 23
console.log(Number(333))
console.log(typeof Number(333))
console.log(Number(42.5))
console.log(Number(-42.5))
console.log(Number("42 soles")) // NaN - Not a Number

// Operadores matemáticos

console.log(1 + 3)
console.log(6 - 5)
console.log(2 * 8)
console.log(2 / 8)
console.log(10 / 2)
console.log(7 % 2) // Residuo
console.log(3 ** 2) // Exponente
console.log(2 ** 4) // Exponente
console.log(Math.pow(3, 2)) // Exponente

// TODO: Ejercicio: Dadas dos variables, a con valor 10 y b con valor 3. Realiza una operación que permita obtener el residuo de la división entre a y b. Luego muestra el resultado en consola.

// Comparar: === y no ==

// Para saber si dos valores son iguales, y siempre devuelve un boolean(false o true)

// === (igualdad estricta): compara el valor y el tipo de dato
// ==  (igualdad débil): convierte los tipos antes de comparar

console.log(5 === 5)   // true
console.log(5 === "5") // false

console.log(5 == 5)   // true ??
console.log(5 == "5") // true ??

const cadena = "Jose"
console.log(cadena === "Jose") // true

// TODO: Ejercicio: Las dos notas llegaron como texto de un formulario.
const nota1 = "14";
const nota2 = "17";

// 1. Muestra el promedio correcto (debe dar 15.5).
// 2. Muestra si nota1 es igual al número 14 usando ===.
console.log((nota1 + nota2) / 2); // Este cálculo está mal: arréglalo