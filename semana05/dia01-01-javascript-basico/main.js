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