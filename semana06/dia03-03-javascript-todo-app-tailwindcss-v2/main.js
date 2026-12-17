const taskInput = document.querySelector('.task__input')

taskInput.addEventListener('keydown', (event) => {
  
  if (event.key === 'Enter') {
    console.log('agregando tarea...', event.key, event.keyCode)
  }
})