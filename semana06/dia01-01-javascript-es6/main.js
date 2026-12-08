console.log('Hola JS')

// Historia

// ES20215 -> ES6 (ES: ECMAScript) . Vamos a encontrar let/const, arrow functions, clases, módulos, template strings, ...
// JS -> es el lenguaje que la implementan los navegadores
// 2015 -> ES2015 (ES6) Es una especificación
// 2016 -> ES2016, ES2017 (includes, async/await, ?., ??)

// DESTRUCTURING DE ARREGLOS Y OBJETOS

// Un forma de extraer las propiedades(elementos) de un objeto o de un arreglo en nuevas variables

const miObjeto = {
  nombre: 'Victor',
  apellido: 'Villazón',
  colorFavorito: 'verde',
  edad: 40,
}

// Sin destructuring

const nombre = miObjeto.nombre
const apellido = miObjeto.apellido
const edad = miObjeto.edad

console.log(nombre, apellido, edad)

// Con destructuring

const { colorFavorito  } = miObjeto

console.log(colorFavorito)

// Alias en destructuring de objetos

