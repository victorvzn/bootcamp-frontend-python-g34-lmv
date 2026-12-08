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

// Extrae las propiedades de un objeto/arreglo para reutilizar en otros objetos/arreglos

const producto = {
  nombre: 'Laptop',
  precio: 7599,
  categoria: 'tech',
}

const cliente = {
  nombre: 'Jorge',
  isVip: true
}

// ¿Cómo juntamos las propiedades producto y cliente en un solo objeto?

console.log(producto + cliente) // ❌💔😵 [object Object][object Object]

const nuevoObjeto1 = { producto: producto, cliente: cliente}

console.log(nuevoObjeto1)

const nuevoObjeto2 = { ...producto, ...cliente }

console.log(nuevoObjeto2) // El nombre del producto fue sobreescrito ¡CUDIDADO!

// SPREAD OPERATOR EVITANDO "COLISIONES DE PROPIEDADES"

const nuevoObjetoSinColisiones = {
  producto: producto,
  cliente: cliente
}

console.log(nuevoObjetoSinColisiones)
console.log(nuevoObjetoSinColisiones.producto.nombre)
console.log(nuevoObjetoSinColisiones.cliente.nombre)

// OTROS MÉTODOS DE OBJETOS

console.log(Object.keys(producto)) // Obtenemos solo las claves(keys) del objeto y son devueltas en un arreglo
console.log(Object.values(producto)) // Obtenemos solo las valores(Values) del objeto y son devueltas en un arreglo
console.log(Object.entries(producto)) // Convertimos un objeto en un arreglo y lo que devuelve es un arreglo de arreglos

// Arrow function, let, const, template strings, destructuring, clases, módulos, promesas

