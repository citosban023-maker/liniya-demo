const booking = document.querySelector('#booking');
const submit = booking.querySelector('button');
const result = booking.querySelector('[role=status]');
const fixed = document.querySelector('.fixed');
const intro = document.querySelector('.intro');

function options(id, values) {
  const group = document.getElementById(id);
  for (const value of values) {
    const label = document.createElement('label');
    label.innerHTML = '<input type="radio" name="'+id+'"><span></span>';
    label.firstChild.value = value;
    label.lastChild.textContent = value;
    group.append(label);
  }
}
const days = [1,2,4,5].map(offset => {
  const day = new Date();
  day.setDate(day.getDate() + offset);
  return day.toLocaleDateString('ru-RU',{day:'numeric', month:'long'});
});
options('dates', days);
options('times', ['10:00','12:30','15:00','17:30']);

booking.addEventListener('change', () => {
  result.textContent = '';
  submit.disabled = booking.querySelectorAll(':checked').length !== 2;
  submit.innerHTML = 'Выбрать время <i></i>';
});
submit.addEventListener('click', () => {
  const [day, time] = booking.querySelectorAll(':checked');
  submit.textContent = 'Вы выбрали время';
  result.textContent = day.value + ' в ' + time.value + '. Это демо. Запись не создана, данные не отправлены.';
});
function updateButton() {
  fixed.hidden = intro.getBoundingClientRect().bottom > 0 ||
    booking.getBoundingClientRect().top < innerHeight;
}
addEventListener('scroll', updateButton, {passive:true});
addEventListener('resize', updateButton);
updateButton();
