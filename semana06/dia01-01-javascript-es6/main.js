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
  edad: 45,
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

const { edad: miEdad } = miObjeto

console.log(edad)
console.log(miEdad)

// DESTRUCTURING EN ARRAYS

const amigos = ['leo', 'marcial', 'samy', 'mateo', 'andre', 'victor']

// Sin destructuring

const amigoLeo = amigos[0]
const amigoSamy = amigos[2]
const amigoAndre = amigos[4]

console.log(amigoLeo, amigoSamy, amigoAndre)

// Con destructuring

const [amigo1, amigo2, amigo3, amigo4, , amigo6] = amigos

console.log(amigo1, amigo2, amigo3, amigo4, amigo6)

// DESTRUCTURING + SPREAD OPERATOR (...)