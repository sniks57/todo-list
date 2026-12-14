const form = document.querySelector('.todo-form');
const list = document.querySelector('.todo-list');

const createTask = (text) => {
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = text;

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Изменить';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Удалить';

  editBtn.addEventListener('click', () => {
    if (editBtn.textContent === 'Изменить') {
      const input = document.createElement('input');
      input.value = span.textContent;
      li.replaceChild(input, span);
      editBtn.textContent = 'Сохранить';
      input.focus();
    } else {
      const input = li.querySelector('input');
      const value = input.value.trim();
      if (value === '') {
        return;
      }
      span.textContent = value;
      li.replaceChild(span, input);
      editBtn.textContent = 'Изменить';
    }
  });

  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  li.append(span, editBtn, deleteBtn);
  return li;
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const text = formData.get('task').trim();
  if (text === '') {
    return;
  }
  list.append(createTask(text));
  e.target.reset();
});
