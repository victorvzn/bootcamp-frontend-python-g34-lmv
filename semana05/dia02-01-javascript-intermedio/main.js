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

// Insertar nuevos elementos en un arreglo al final (push)

const listaDeNombres = ['Favio', 'Luis']

console.log(listaDeNombres)

listaDeNombres.push('Victor')
listaDeNombres.push('Rodrigo')

console.log(listaDeNombres)

// Remover elementos del final de un arreglo (pop)

listaDeNombres.pop()
listaDeNombres.pop()
listaDeNombres.pop()

console.log(listaDeNombres)

// Insertar un elemento en una posición determinada

listaDeNombres.splice(0, 0, 'CÓDIGO')
listaDeNombres.splice(1, 0, 'TECSUP')

console.log(listaDeNombres)

// Eliminar un elemento en un posición determinada

listaDeNombres.splice(1, 1)

console.log(listaDeNombres)

// Obtener el tamaño de nuestro arreglo

console.log(listaDeNombres.length) // 2
console.log(listaDeValores.length) // 10

// TODO: Otras funciones - slice (Investiguen)

// TODO: Ejercicios
// 1. Eliminar números repetidos: Dado un array de números, crea un nuevo array que contenga únicamente los números que aparecen una sola vez. No modifiques el array original.
const numerosPositivos = [5, 2, 8, 5, 3, 2, 9, 8, 1];
// Resultado esperado: [3, 9, 1]

// 2. Eliminar números negativos: Dado un array de números positivos, negativos y ceros, elimina todos los números negativos del mismo array utilizando splice().
const numerosNegativos = [10, -5, 8, -2, 0, 15, -9, 4, -1];
// Resultado esperado: [10, 8, 0, 15, 4]

// 3. Encontrar el segundo mayor: Dado un array de números desordenados, encuentra el segundo número más grande sin ordenar el array. Si hay números repetidos, considera únicamente valores distintos.
const numerosDesordenados = [12, 45, 7, 89, 23, 89, 34, 56];
// Resultado esprado: 56

// MÉTODOS DE ARREGLOS (INCLUDES, FILTER, MAP, SORT, FOREACH, REDUCE)

// Método INCLUDES, nos indica si el valor que se pasa como parámetro se encuentra en el arreglo y siempre devuelve un boolean(true o false)

const lenguajes = ['javascript', 'php', 'python', 'C', 'c++', 'java', 'python']

console.log(lenguajes.includes('java')) // true: java
console.log(lenguajes.includes('cobol')) // false: cobol

// Método FILTER, nos ayuda a ubicar un elemento dentro de un arreglo usando una condición y devuelve un nuevo arreglo con lo que encontró.

const resultado = lenguajes.filter(function(lenguaje) {
  // return lenguaje === 'java'
  // return lenguaje === 'python'
  return lenguaje.toLowerCase().includes('c')
})

console.log(resultado)

// Método MAP, evalua un arreglo, lo modifica y hay que pasarle una función. Nos devuelve un arreglo modificado. Siempre devuelve un nuevo arreglo.

console.log(lenguajes)

const nombreConTituloEspecial = lenguajes.map(function(lenguaje) {
  // Lógica para evaluar y modificar el arreglo
  // return lenguaje
  // return 'hola'
  return '*' + lenguaje + '*'
})

console.log(nombreConTituloEspecial)