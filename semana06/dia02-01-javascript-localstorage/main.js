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