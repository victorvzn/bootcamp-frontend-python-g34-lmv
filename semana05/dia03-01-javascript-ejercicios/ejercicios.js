// TODO: Resolver los siguientes 30 ejercicios para el lunes y compartir conmigo su repositorio con las soluciones en el canal Frontend - Retos #semana-05.

// Ejercicio 1: Contar vocales
// Descripción: Retorna cuántas vocales contiene un texto dado, sin importar mayúsculas.

function contarVocales(texto) {
  const vocales = 'aeiouáéíóú'
  let contador = 0

  for (let i = 0; i < texto.length; i++) {
    const letra = texto[i].toLowerCase()

    if (vocales.includes(letra)) {
      contador = contador + 1
    }
  }

  return contador
}

// function contarVocales(texto) {
//   return [...texto.toLowerCase()].filter(c => 'aeiou'.includes(c)).length;
// }

console.log('Ejercicio 1: Contar vocales')
console.log(contarVocales('Hola Mundo')) //  → 4
console.log(contarVocales('AEIOU')) //  → 5
console.log(contarVocales('xyz')) // → 0
console.log(contarVocales('Programación')) //  → 5


// Ejercicio 2: Eliminar duplicados
// Descripción: Elimina elementos duplicados de un array manteniendo el orden.

function eliminarDuplicados(arr = []) {
  // return [...new Set(arr)]

  const resultado = []

  for (let i = 0; i < arr.length; i++) {
    if(!resultado.includes(arr[i])) {  // si no se encuentra arr[i] en resultado entonces lo agrego a resultado
      resultado.push(arr[i])
    }
  }

  return resultado
}

console.log('Ejercicio 2: Eliminar duplicados')
console.log(eliminarDuplicados([1,2,2,3])) // → [1,2,3]
console.log(eliminarDuplicados(['a', 'b', 'a'])) // → ['a','b']
console.log(eliminarDuplicados([])) // → []
console.log(eliminarDuplicados([true, false, true])) // → [true, false]


// Ejercicio 3: Invertir texto
// Descripción: Invierte una cadena de texto.

function invertirTexto(texto = '') {
  return texto;
}

console.log('Ejercicio 3: Invertir texto')
console.log(invertirTexto('hola')) // → 'aloh'
console.log(invertirTexto('123')) // → '321'
console.log(invertirTexto('')) // → ''


// Ejercicio 4: Sumar array
// Descripción: Retorna la suma total de todos los números en un array.

function sumarArray(arr = []) {
  return arr.reduce(function (acumulador, numeroActual) {
    return acumulador + numeroActual
  }, 0);
}

console.log('Ejercicio 4: Sumar array')
console.log(sumarArray([1,2,3])) // → 6
console.log(sumarArray([])) // → 0
console.log(sumarArray([-1, 1])) // → 0


// Ejercicio 5: Celsius a fahrenheit
// Descripción: Convierte grados Celsius a Fahrenheit.

function celsiusAFahrenheit(c = 0) {
  return c;
}

console.log('Ejercicio 5: Celsius a fahrenheit')
console.log(celsiusAFahrenheit(100)) // → 212
console.log(celsiusAFahrenheit(-40)) // → -40
console.log(celsiusAFahrenheit(0)) // → 32


// Ejercicio 6: Es palindromo
// Descripción: Retorna true si un texto es un palíndromo (ignora espacios y mayúsculas).

function esPalindromo(texto = '') {
  return false;
}

console.log('Ejercicio 6: Es palindromo')
console.log(esPalindromo('Hola')) // → false
console.log(esPalindromo('A man a plan a canal Panama')) // → true
console.log(esPalindromo('Anita lava la tina')) // → true


// Ejercicio 7: Elementos en Común
// Descripción: Retorna un array con los elementos en común entre dos arrays (sin repetir).

function elementosEnComun(arr1 = [], arr2 = []) {
  return [];
}

console.log('Ejercicio 7: Elementos en Común')
console.log(elementosEnComun(['a','b'], ['b','c'])) // → ['b']
console.log(elementosEnComun([], [1,2])) // → []
console.log(elementosEnComun([1,2,3], [2,3,4])) // → [2,3]
console.log(elementosEnComun([true], [true, false])) // → [true]


// Ejercicio 8: Mayor número
// Descripción: Retorna el número más grande de un array de números.

function mayorNumero(arr = []) {
  return -1;
}

console.log('Ejercicio 8: Mayor número')
console.log(mayorNumero([-1, -5, -3])) // → -1
console.log(mayorNumero([42])) // → 42
console.log(mayorNumero([1, 5, 3])) // → 5


// Ejercicio 9: Repetir texto
// Descripción: Repite un texto N veces separados por espacio.

function repetirTexto(texto = '', veces = 1) {
  // return Array(veces).fill(texto).join(' ')

  let resultado = ''

  for (let i = 0; i < veces; i++) {
    if (i > 0) {
      resultado = resultado + ' '
    }

    resultado = resultado + texto
  }

  return resultado
}

console.log('Ejercicio 9: Repetir texto')
console.log(repetirTexto('JS', 1)) // → 'JS'
console.log(repetirTexto('Bye', 0)) // → ''
console.log(repetirTexto('Hola', 3)) // → 'Hola Hola Hola'


// Ejercicio 10: Capitalizar
// Descripción: Convierte la primera letra de un texto en mayúscula.

function capitalizar(texto = '') {
  return texto;
}

console.log('Ejercicio 10: Capitalizar')
console.log(capitalizar('javaScript')) // → 'JavaScript'
console.log(capitalizar('')) // → ''
console.log(capitalizar('hola')) // → 'Hola'


// Ejercicio 11: Filtrar pares
// Descripción: Retorna un nuevo array con solo los números pares del array original.

function filtrarPares(arr = []) {
  return arr;
}

console.log('Ejercicio 11: Filtrar pares')
console.log(filtrarPares([5,7,9])) // → []
console.log(filtrarPares([0, 10, 15])) // → [0, 10]
console.log(filtrarPares([1,2,3,4])) // → [2,4]


// Ejercicio 12: Contar palabras
// Descripción: Cuenta cuántas palabras tiene una frase (separadas por espacios).

function contarPalabras(frase = '') {
  return 0;
}

console.log('Ejercicio 12: Contar palabras')
console.log(contarPalabras('')) // → 0
console.log(contarPalabras(' Uno dos tres ')) // → 3
console.log(contarPalabras('Hola mundo JS')) // → 3


// Ejercicio 13: Reemplazar palabra
// Descripción: Reemplaza una palabra específica por otra dentro de una frase.

function reemplazarPalabra(frase = '', buscar = '', reemplazar = '') {
  return frase;
}

console.log('Ejercicio 13: Reemplazar palabra')
console.log(reemplazarPalabra('Hola mundo', 'mundo', 'JS')) // → 'Hola JS'
console.log(reemplazarPalabra('La casa es blanca', 'blanca', 'roja')) // → 'La casa es roja'
console.log(reemplazarPalabra('Me gusta el café', 'café', 'té')) // → 'Me gusta el té'


// Ejercicio 14: Limpiar array
// Descripción: Elimina todos los valores falsy de un array.

function limpiarArray(arr = []) {
  return arr;
}

console.log('Ejercicio 14: Limpiar array')
console.log(limpiarArray([null, undefined, NaN, 4])) // → [4]
console.log(limpiarArray(['a', '', 'b'])) // → ['a', 'b']  
console.log(limpiarArray([0, 1, false, 2, '', 3])) // → [1, 2, 3]


// Ejercicio 15: Generar rango
// Descripción: Genera un array del 1 al número dado (inclusive).

function generarRango(n = 0) {
  return [];
}

console.log('Ejercicio 15: Generar rango')
console.log(generarRango(1)) // → [1]
console.log(generarRango(0)) // → []
console.log(generarRango(3)) // → [1, 2, 3]


// Ejercicio 16: Caracter frecuente
// Descripción: Retorna el carácter que más veces aparece en un texto (ignora espacios).

function caracterFrecuente(texto = '') {
  return '';
}

console.log('Ejercicio 16: Caracter frecuente')
console.log(caracterFrecuente('xyz xyz')) // → 'x'
console.log(caracterFrecuente('aa bb cc dd')) // → 'a'
console.log(caracterFrecuente('aabbbc')) // → 'b'


// Ejercicio 17: Contar ocurrencias
// Descripción: Cuenta cuántas veces aparece cada palabra en una frase y devuelve un objeto.

function contarOcurrencias(frase = '') {
  return {};
}

console.log('Ejercicio 17: Contar ocurrencias')
console.log(contarOcurrencias('a b a b c')) // → { a: 2, b: 2, c: 1 }
console.log(contarOcurrencias('')) // → {}
console.log(contarOcurrencias('hola hola mundo')) // → { hola: 2, mundo: 1 }


// Ejercicio 18: Obtener longitudes
// Descripción: Retorna un array con las longitudes de cada palabra en un texto.

function obtenerLongitudes(texto = '') {
  return [];
}

console.log('Ejercicio 18: Obtener longitudes')
console.log(obtenerLongitudes('Hola mundo JS')) // → [4, 5, 2]
console.log(obtenerLongitudes('a bc def')) // → [1, 2, 3]
console.log(obtenerLongitudes('')) // → []


// Ejercicio 19: Promedio array
// Descripción: Calcula el promedio de un array de números.

function promedioArray(arr = []) {
  return 0;
}

console.log('Ejercicio 19: Promedio array')
console.log(promedioArray([2, 4, 6, 8])) // → 5
console.log(promedioArray([10])) // → 10
console.log(promedioArray([])) // → 0


// Ejercicio 20: Texto a lista
// Descripción: Convierte una cadena separada por comas en un array limpio y sin espacios extra.

function textoALista(texto = '') {
  return [];
}

console.log('Ejercicio 20: Texto a lista')
console.log(textoALista(' manzana, pera , uva')) // → ['manzana', 'pera', 'uva']
console.log(textoALista('a,b,c')) // → ['a', 'b', 'c']
console.log(textoALista('')) // → []


// Ejercicio 21: Duplicar precios
// Descripción: Genera un nuevo array con los precios de los productos duplicados.

function duplicarPrecios(productos = []) {
  return [];
}

console.log('Ejercicio 21: Duplicar precios')
console.log(duplicarPrecios([
  { nombre: 'Mouse', precio: 50 },
  { nombre: 'Teclado', precio: 80 },
  { nombre: 'Monitor', precio: 500 }
])) // → [100, 160, 1000]


// Ejercicio 22: Filtrar usuarios activos
// Descripción: Obtén los usuarios que tengan su cuenta activa y sean mayores de edad.

function filtrarUsuariosActivos(usuarios = []) {
  return [];
}

console.log('Ejercicio 22: Filtrar usuarios activos')
console.log(filtrarUsuariosActivos([
  { nombre: 'Ana', edad: 25, activo: true },
  { nombre: 'Luis', edad: 17, activo: true },
  { nombre: 'Pedro', edad: 30, activo: false },
  { nombre: 'Maria', edad: 22, activo: true }
])) // → [{ nombre: 'Ana', edad: 25, activo: true }, { nombre: 'Maria', edad: 22, activo: true }]


// Ejercicio 23: Sumar las ventas
// Descripción: Calcula el monto total de todas las ventas realizadas.

function sumarVentas(ventas = []) {
  return 0;
}

console.log('Ejercicio 23: Sumar las ventas')
console.log(sumarVentas([
  { producto: 'Laptop', monto: 2500 },
  { producto: 'Mouse', monto: 50 },
  { producto: 'Teclado', monto: 150 },
  { producto: 'Monitor', monto: 900 }
])) // → 3600


// Ejercicio 24: Filtrar pedidos prioritarios
// Descripción: Obtén los pedidos cuyos identificadores se encuentren dentro del array de pedidos prioritarios.

function filtrarPedidosPrioritarios(pedidos = [], prioritarios = []) {
  return [];
}

console.log('Ejercicio 24: Filtrar pedidos prioritarios')
console.log(filtrarPedidosPrioritarios([
  { id: 101, producto: 'Laptop', monto: 2500 },
  { id: 102, producto: 'Mouse', monto: 50 },
  { id: 103, producto: 'Teclado', monto: 150 },
  { id: 104, producto: 'Monitor', monto: 900 }
], [101, 103])) // → [{ id: 101, producto: 'Laptop', monto: 2500 }, { id: 103, producto: 'Teclado', monto: 150 }]


// Ejercicio 25: Obtener nombres completos
// Descripción: Transforma el array de usuarios en un array que contenga únicamente sus nombres completos.

function obtenerNombresCompletos(usuarios = []) {
  return [];
}

console.log('Ejercicio 25: Obtener nombres completos')
console.log(obtenerNombresCompletos([
  { nombre: 'Carlos', apellido: 'Perez', edad: 25 },
  { nombre: 'Lucia', apellido: 'Torres', edad: 30 },
  { nombre: 'Mario', apellido: 'Lopez', edad: 22 }
])) // → ['Carlos Perez', 'Lucia Torres', 'Mario Lopez']


// Ejercicio 26: Calcular sueldo por área
// Descripción: Calcula cuánto dinero se paga en total a los empleados que pertenecen al área de programación.

function calcularSueldoPorArea(empleados = []) {
  return 0;
}

console.log('Ejercicio 26: Calcular sueldo por área')
console.log(calcularSueldoPorArea([
  { nombre: 'Ana', area: 'Programacion', sueldo: 2500 },
  { nombre: 'Luis', area: 'Diseño', sueldo: 1800 },
  { nombre: 'Pedro', area: 'Programacion', sueldo: 3000 },
  { nombre: 'Maria', area: 'Marketing', sueldo: 2000 }
])) // → 5500


// Ejercicio 27: Aplicar descuentos
// Descripción: Genera un nuevo array de productos aplicando un descuento del 20%, conservando sus demás propiedades.

function aplicarDescuentos(productos = []) {
  return [];
}

console.log('Ejercicio 27: Aplicar descuentos')
console.log(aplicarDescuentos([
  { nombre: 'Laptop', precio: 3000, stock: 5 },
  { nombre: 'Celular', precio: 1500, stock: 10 },
  { nombre: 'Tablet', precio: 1000, stock: 7 }
])) // → [{ nombre: 'Laptop', precio: 2400, stock: 5 }, { nombre: 'Celular', precio: 1200, stock: 10 }, { nombre: 'Tablet', precio: 800, stock: 7 }]


// Ejercicio 28: Usuarios con intereses en común
// Descripción: Obtén los usuarios que tengan al menos uno de los intereses buscados.

function filtrarUsuariosPorIntereses(usuarios = [], interesesBuscados = []) {
  return [];
}

console.log('Ejercicio 28: Usuarios con intereses en común')
console.log(filtrarUsuariosPorIntereses([
  { nombre: 'Ana', intereses: ['musica', 'deporte'] },
  { nombre: 'Luis', intereses: ['lectura', 'cine'] },
  { nombre: 'Pedro', intereses: ['deporte', 'videojuegos'] },
  { nombre: 'Maria', intereses: ['cocina', 'musica'] }
], ['deporte', 'musica'])) // → [{ nombre: 'Ana', intereses: ['musica', 'deporte'] }, { nombre: 'Pedro', intereses: ['deporte', 'videojuegos'] }, { nombre: 'Maria', intereses: ['cocina', 'musica'] }]


// Ejercicio 29: Calcular valor del inventario
// Descripción: Calcula el valor total del inventario multiplicando el precio por el stock de cada producto.

function calcularValorInventario(productos = []) {
  return 0;
}

console.log('Ejercicio 29: Calcular valor del inventario')
console.log(calcularValorInventario([
  { nombre: 'Laptop', precio: 2500, stock: 3 },
  { nombre: 'Mouse', precio: 50, stock: 10 },
  { nombre: 'Teclado', precio: 150, stock: 5 }
])) // → 9000


// Ejercicio 30: Resumen de compras
// Descripción: Obtén los nombres de los productos comprados y calcula el monto total de las compras completadas.

function resumenCompras(compras = []) {
  return {};
}

console.log('Ejercicio 30: Resumen de compras')
console.log(resumenCompras([
  { producto: 'Laptop', precio: 2500, estado: 'completado' },
  { producto: 'Mouse', precio: 80, estado: 'pendiente' },
  { producto: 'Teclado', precio: 150, estado: 'completado' },
  { producto: 'Monitor', precio: 900, estado: 'completado' },
  { producto: 'Audifonos', precio: 120, estado: 'cancelado' }
])) // → { productos: ['Laptop', 'Teclado', 'Monitor'], total: 3550 }