// LocalStorage

// Es una forma de guardar datos en el navegador
// LocalStorage es para guardar solo cadenas de texto
// Límite: ~5MB

// Guardar datos
localStorage.setItem('nombre', 'Victor')
localStorage.setItem('color', 'blue')

// Obtener o recuperar los datos de LS
console.log(localStorage.getItem('nombre'))
console.log(localStorage.getItem('color'))
console.log(localStorage.getItem('comidaFavorita')) // null

// Eliminar un dato
localStorage.removeItem('color')

// Limpiar todo
// localStorage.clear()

// Guardar objetos o arreglos

// Importante: tenemos que convertirlos a cadenas de texto si los guardamos

const user = { name: 'Victor', age: 40 }

// Guardar un objeto/array
localStorage.setItem('user', user) // [object Object] ❓
// El método stringify convierte el objeto en objeto/arreglo tipo adena
localStorage.setItem('user', JSON.stringify(user)) // ✅

// Obtener o recuperar un objeto/array
const user2 = localStorage.getItem('user')
// La propiedad parse convierte el objeto tipo cadena en objeto/arreglo
const user3 = JSON.parse(localStorage.getItem('user'))

console.log(typeof user2) // string
console.log(user3, user3.name, user3.age) // {name: 'Victor', age: 40} 'Victor' 40