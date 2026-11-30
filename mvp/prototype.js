const details = [
  ['Аренда', '1 200 ₽ за весь срок, с пятницы по воскресенье.'],
  ['Залог', '2 000 ₽ при получении, возврат после проверки комплекта.'],
  ['Комплект', 'Проектор, кабель питания и HDMI-кабель.'],
  ['Получение', 'В пятницу в холле в 18:00 или в 19:00, после подтверждения.'],
  ['Возврат', 'В воскресенье до 18:00, в тот же холл.']
];
const offer = document.getElementById('offer');
const group = new URLSearchParams(location.search).get('v');
if (group === 'A') {
  const paragraph = document.createElement('p');
  paragraph.textContent = details.map(([label,value]) => label + ' — ' + value).join(' ');
  offer.append(paragraph);
} else {
  const list = document.createElement('dl');
  for (const [label,value] of details) {
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    list.append(term, description);
  }
  offer.append(list);
}
const title = document.getElementById('stage');
const content = document.getElementById('content');
let slot = '';
function show(heading, html) {
  title.textContent = heading;
  content.innerHTML = html;
}
function action(label, callback, secondary = false) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  if (secondary) button.className = 'secondary';
  button.addEventListener('click',callback);
  content.append(button);
  return button;
}
function start() {
  slot = '';
  show('Выберите время получения','<fieldset><legend>Пятница</legend><label><input type="radio" name="slot" value="18:00"> 18:00</label><label><input type="radio" name="slot" value="19:00"> 19:00</label></fieldset>');
  const submit = action('Запросить слот', requestSlot);
  submit.disabled = true;
  content.querySelectorAll('[name=slot]').forEach(input => input.addEventListener('change', () => {slot = input.value;submit.disabled = false;}));
  action('Условия не подходят', () => finish('Отказ от предложения','Вы завершили учебный сценарий до бронирования.'),true);
}
function requestSlot() {
  show('Ожидает подтверждения','<p>Запрошено время '+slot+'. В пилоте координатор сверит расписание с владельцем. Для демонстрации выберите его ответ.</p>');
  action('Слот свободен', handover);
  action('Слот занят', () => finish('Слот занят','Бронь не создана. Можно выбрать другое время.'),true);
}
function handover() {
  show('Выдача в '+slot,'<p>Место — холл. Проверьте изображение, кабель питания и HDMI. По условиям примера при получении понадобятся 3 200 ₽, включая возвратный залог.</p>');
  action('Комплект исправен',use);
  action('Есть неисправность',() => finish('Выдача остановлена','Координатор согласует замену или отмену и возврат полученных средств.'),true);
}
function use() {
  show('Результат использования','<p>Удалось провести показ к нужному сроку?</p>');
  action('Да, показ состоялся',() => returnItem(true));
  action('Нет, задача не выполнена',() => returnItem(false),true);
}
function returnItem(success) {
  show('Возврат в воскресенье','<p>До 18:00 верните проектор и оба кабеля в холл. Координатор сверяет комплект и согласует расчёт.</p>');
  action('Комплект и залог возвращены',() => finish('Расчёты закрыты',success ? 'В учебном сценарии показ состоялся, комплект и залог возвращены.' : 'Комплект и залог возвращены. Задача участника осталась невыполненной.'));
  action('Есть расхождение',() => finish('Возврат требует проверки','Координатор сверяет комплект и расчёты с владельцем и арендатором. Случай остаётся открытым.'),true);
}
function finish(heading, message) {
  show(heading,'<p>'+message+'</p>');
  action('Начать заново',start,true);
}
start();
