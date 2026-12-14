const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

const cardThemes = [
  { bg: '#cfe2ff', border: '#b6d4fe' }, // голубой (по умолчанию)
  { bg: '#d1e7dd', border: '#badbcc' }, // зелёный
  { bg: '#fff3cd', border: '#ffecb5' }, // жёлтый
  { bg: '#f8d7da', border: '#f5c2c7' }, // розовый
  { bg: '#e2e3e5', border: '#d3d6d8' }, // серый
];

const createTaskElement = (text) => {
  const li = document.createElement('li');
  li.className = 'task-item';
  li.dataset.colorIndex = '0';

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const colorBtn = document.createElement('button');
  colorBtn.type = 'button';
  colorBtn.className = 'btn btn-color';
  colorBtn.textContent = 'Изменить цвет';

  const editBtn = document.createElement('button');
  editBtn.type = 'button';
  editBtn.className = 'btn btn-edit';
  editBtn.textContent = 'Изменить текст';

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'btn btn-delete';
  deleteBtn.textContent = 'удалить';

  actions.append(colorBtn, editBtn, deleteBtn);
  li.append(span, actions);

  return li;
};

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  const newTask = createTaskElement(text);
  taskList.prepend(newTask);
  taskInput.value = '';
  taskInput.focus();
});

taskList.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const taskItem = btn.closest('.task-item');
  if (!taskItem) return;

  // 1. Удаление задачи
  if (btn.classList.contains('btn-delete')) {
    taskItem.remove();
    return;
  }

  // 2. Изменение цвета карточки
  if (btn.classList.contains('btn-color')) {
    const currentIndex = Number(taskItem.dataset.colorIndex || 0);
    const nextIndex = (currentIndex + 1) % cardThemes.length;
    taskItem.dataset.colorIndex = String(nextIndex);
    taskItem.style.backgroundColor = cardThemes[nextIndex].bg;
    taskItem.style.borderColor = cardThemes[nextIndex].border;
    return;
  }

  // 3. Изменение текста задачи
  if (btn.classList.contains('btn-edit')) {
    const isEditing = taskItem.classList.contains('editing');

    if (!isEditing) {
      const textSpan = taskItem.querySelector('.task-text');
      const currentText = textSpan.textContent;

      const editInput = document.createElement('input');
      editInput.type = 'text';
      editInput.className = 'task-edit-input';
      editInput.value = currentText;

      textSpan.replaceWith(editInput);
      editInput.focus();
      editInput.select();

      btn.textContent = 'Сохранить';
      taskItem.classList.add('editing');

      editInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          btn.click();
        }
      });
    } else {
      const editInput = taskItem.querySelector('.task-edit-input');
      const updatedText = editInput.value.trim() || 'Без названия';

      const newSpan = document.createElement('span');
      newSpan.className = 'task-text';
      newSpan.textContent = updatedText;

      editInput.replaceWith(newSpan);
      btn.textContent = 'Изменить текст';
      taskItem.classList.remove('editing');
    }
  }
});
