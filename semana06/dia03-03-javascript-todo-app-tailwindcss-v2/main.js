const taskInput = document.querySelector('.task__input')
const taskList = document.querySelector('.task__list')

let tasks = [
  {
    title: 'Estudiar javascript',
    completed: true
  },
  {
    title: 'Salir al receso a las 9:00pm',
    completed: true
  },
  {
    title: 'Realizar el reto del fin de semana',
    completed: false
  }
]

taskInput.addEventListener('keydown', (event) => {
  
  if (event.key === 'Enter') {
    console.log('agregando tarea...', event.key, event.keyCode)
  }
})

// Esta función permite dibujar la lista de tareas en el elemento .task__list (ul)
function renderTasks(tasks = []) {
  let lista = ''

  tasks.forEach((task) => {
    lista = lista + '<h1>hola</h1>'
  })

  console.log(lista)

  taskList.innerHTML = lista
}

renderTasks(tasks)