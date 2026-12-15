// const taskInput1 = document.getElementById('task-input')
const taskInput = document.querySelector('.task__input')
const taskAdd = document.querySelector('.task__add')
const taskList = document.querySelector('.task__list')

// EVENTOS
// ELEMENTO.addEventListender(NOMBRE_EVENT, CALLBACK)

taskAdd.addEventListener('click', function(event) {
  // Se ejecutará cuando hagamos click en el botón 'Añadir tarea'
  console.log('Click!!!')

  // MANEJO DEL DOM: Formar de crear elementos dinámicamente con el DOM de Javascript
  const button = document.createElement('button')
  console.log({ button })
  button.textContent = 'Hola soy un botón'
  document.body.appendChild(button)
})

// console.log(taskInput)
// console.log(taskAdd)
// console.log(taskList)