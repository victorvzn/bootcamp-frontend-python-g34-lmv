console.log('Hola JS.')

// TIPOS DE DATOS PRIMITIVOS (Number, String, Boolean, null, undefined, BigInt, Symbol)

// TIPOS DE DATOS NO PRIMITIVOS Arrays(Arreglos), Objects(Objetos), Function, etc

// ARRAYS

// Un arreglo puede contener elementos de cualquier tipo: Number, String, Boolean, null, undefined, BigInt, Symbol, Arrays, Objects, Function, Map, Set, etc

// DECLARACIÓN

const arregloVacio = []
const listaDeNumeros = [25, 36, 89, -99, 15.80]
const listaDeValores = [1, 2, 3, 'Victor', 'Villazón', 'Código', true, null, undefined, ['a', 'e', 'i', 'o', 'u']]

console.log(arregloVacio)
console.log(listaDeNumeros)
console.log(listaDeValores)

// Lectura de los elementos de un arreglo: Acceder por posición

// Cada elemento en un array tiene una posición(índice) que empieza en 0:

const frutas = ["manzana", "pera", "uva"]

console.log(frutas[0])  // manzana
console.log(frutas[2])  // uva
console.log(frutas[frutas.length - 1])  // uva: el último, sin importar el tamaño del arreglo
console.log(frutas.at(-1)) // uva: at acepta posiciones negativas
console.log(frutas.at(-2)) // pera
console.log(frutas[999])   // undefined
console.log(listaDeValores[9][2]) // i: arreglo dentro de otro arreglo

// Escritura en un arreglo
listaDeValores[3] = 'Elisbaan'
listaDeValores[7] = 2026
console.log(listaDeValores)