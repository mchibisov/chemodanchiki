'use strict';

const products = [
  {id:'projector', name:'Портативный проектор', category:'Техника', price:600, deposit:2000, description:'Для фильма или презентации', kit:'Проектор, кабель питания и HDMI. Проверьте разъём ноутбука.'},
  {id:'suitcase', name:'Чемодан ручной клади', category:'Поездки', price:320, deposit:1200, description:'Для короткой поездки', kit:'Чемодан с четырьмя колёсами и выдвижной ручкой.'},
  {id:'drill', name:'Дрель-шуруповёрт', category:'Инструменты', price:420, deposit:1500, description:'Для сборки мебели', kit:'Шуруповёрт, аккумулятор, зарядка и набор бит.'},
  {id:'speaker', name:'Беспроводная колонка', category:'Техника', price:280, deposit:1000, description:'Для музыки и встреч', kit:'Колонка и зарядный кабель USB-C.'},
  {id:'game', name:'Настольная игра', category:'Досуг', price:180, deposit:700, description:'Для вечера с компанией', kit:'Поле, карточки, фишки и правила. Сверьте комплект перед возвратом.'},
  {id:'tripod', name:'Штатив для телефона', category:'Техника', price:220, deposit:800, description:'Для съёмки и видеозвонков', kit:'Складной штатив и держатель телефона.'}
];
const byId = new Map(products.map(item => [item.id, item]));
const find = id => document.getElementById(id);
const unit = 24 * 60 * 60 * 1000;
const money = new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:0});
const rub = amount => money.format(amount);
const list = find('products');
const search = find('search');
const sort = find('sort');
const cartDialog = find('cart-dialog');
const itemDialog = find('item-dialog');
const start = find('start');
const end = find('end');
const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
const nextDay = day => new Date(Date.parse(day) + unit).toISOString().slice(0,10);
let category = 'Все вещи';
let chosen = new Set();

try {
  const saved = JSON.parse(localStorage.getItem('chemodanchiki.catalog') || '[]');
  if (Array.isArray(saved)) chosen = new Set(saved.filter(id => byId.has(id)));
} catch {
  // Local storage can be unavailable in private browsers or embedded previews.
}

start.min = today;
start.value = today;
end.min = nextDay(today);
end.value = end.min;

function setChosen(id, add) {
  if (add) chosen.add(id);
  else chosen.delete(id);
  try {
    localStorage.setItem('chemodanchiki.catalog', JSON.stringify([...chosen]));
  } catch {
    // The list still works in this tab.
  }
  renderCart();
  for (const button of list.querySelectorAll('[data-add]')) {
    changeAddButton(button, button.dataset.add);
  }
}

function changeAddButton(button, id) {
  const selected = chosen.has(id);
  button.textContent = selected ? 'Убрать из списка' : 'В список';
  button.setAttribute('aria-pressed', String(selected));
}

function photo(item, eager = false) {
  return '<img class="product-image" src="images/' + item.id + '.webp" alt="' + item.name +
    '" width="600" height="420" loading="' + (eager ? 'eager' : 'lazy') + '">';
}

function renderCatalog() {
  const query = search.value.trim().toLocaleLowerCase('ru');
  const visible = products.filter(item =>
    (category === 'Все вещи' || item.category === category) &&
    (item.name + ' ' + item.description + ' ' + item.kit).toLocaleLowerCase('ru').includes(query)
  );
  if (sort.value === 'low') visible.sort((a,b) => a.price - b.price);
  if (sort.value === 'high') visible.sort((a,b) => b.price - a.price);
  find('result-count').textContent = 'Найдено: ' + visible.length + ' из ' + products.length;
  list.innerHTML = visible.length ? visible.map(item =>
    '<article class="card">' + photo(item) + '<div class="card-body">' +
    '<p class="eyebrow">' + item.category + '</p><h3>' + item.name + '</h3>' +
    '<p class="description">' + item.description + '</p>' +
    '<p class="card-price"><strong>' + rub(item.price) + '</strong> / сутки<br>' +
    '<small>Возвратный залог ' + rub(item.deposit) + '</small></p>' +
    '<div class="actions"><button type="button" class="outline" data-detail="' + item.id +
    '">Подробнее</button><button type="button" class="primary" data-add="' + item.id +
    '"></button></div></div></article>'
  ).join('') : '<p class="empty">Ничего не найдено. Попробуйте другое слово или категорию.</p>';
  for (const button of list.querySelectorAll('[data-add]')) changeAddButton(button, button.dataset.add);
}

function openItem(item) {
  find('item-name').textContent = item.name;
  find('item-content').innerHTML = photo(item,true) + '<p>' + item.kit + '</p>' +
    '<p><strong>' + rub(item.price) + ' / сутки</strong> · Возвратный залог ' + rub(item.deposit) +
    '</p><button type="button" class="primary" id="choose-item"></button>';
  const button = find('choose-item');
  changeAddButton(button,item.id);
  button.addEventListener('click', () => {
    setChosen(item.id,!chosen.has(item.id));
    changeAddButton(button,item.id);
  });
  itemDialog.showModal();
}

function quote(items, days) {
  const rent = items.reduce((total,item) => total + item.price * days, 0);
  const deposit = items.reduce((total,item) => total + item.deposit, 0);
  const discount = days >= 3 ? Math.round(rent * 15 / 100) : 0;
  return {rent,deposit,discount,net:rent-discount,payable:rent-discount+deposit};
}

function renderCart() {
  const items = [...chosen].map(id => byId.get(id));
  find('cart-count').textContent = items.length;
  find('quote-status').textContent = '';
  find('cart-list').innerHTML = items.length ? items.map(item =>
    '<div class="cart-row"><div><strong>' + item.name + '</strong><small>' + rub(item.price) +
    ' / сутки · залог ' + rub(item.deposit) + '</small></div><button type="button" class="outline" data-remove="' +
    item.id + '" aria-label="Убрать из списка: ' + item.name + '">Убрать</button></div>'
  ).join('') : '<p class="empty">Список пуст. Добавьте вещь из каталога.</p>';

  const days = (Date.parse(end.value) - Date.parse(start.value)) / unit;
  const valid = start.value >= today && Number.isInteger(days) && days >= 1 && days <= 7;
  find('cart-error').textContent = valid ? '' : 'Укажите период от 1 до 7 суток, начиная с сегодняшней даты или позже.';
  find('quote-button').disabled = !valid || !items.length;
  find('totals').innerHTML = '';
  if (!valid || !items.length) return false;

  const total = quote(items,days);
  const rows = [
    ['Срок, суток',days],
    ['Аренда до скидки',rub(total.rent)],
    ['Скидка за срок' + (total.discount ? ' · 15%' : ''),total.discount ? '−' + rub(total.discount) : rub(0)],
    ['Стоимость аренды',rub(total.net)],
    ['Возвратный залог',rub(total.deposit)],
    ['Итого при получении',rub(total.payable)]
  ];
  find('totals').innerHTML = '<dl>' + rows.map(([label,value],index) =>
    '<div class="total-row' + (index === rows.length - 1 ? ' payable' : '') +
    '"><dt>' + label + '</dt><dd>' + value + '</dd></div>'
  ).join('') + '</dl>';
  return true;
}

for (const name of ['Все вещи',...new Set(products.map(item => item.category))]) {
  const button = document.createElement('button');
  button.className = 'chip';
  button.type = 'button';
  button.textContent = name;
  button.setAttribute('aria-pressed',String(name === category));
  button.addEventListener('click', () => {
    category = name;
    for (const chip of find('categories').children) chip.setAttribute('aria-pressed',String(chip === button));
    renderCatalog();
  });
  find('categories').append(button);
}
search.addEventListener('input',renderCatalog);
sort.addEventListener('change',renderCatalog);
list.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.detail) openItem(byId.get(button.dataset.detail));
  if (button.dataset.add) setChosen(button.dataset.add,!chosen.has(button.dataset.add));
});
find('open-cart').addEventListener('click', () => {
  renderCart();
  cartDialog.showModal();
});
for (const dialog of [itemDialog,cartDialog]) dialog.querySelector('.close').addEventListener('click', () => dialog.close());
start.addEventListener('change', () => {
  if (start.value) {
    end.min = nextDay(start.value);
    if (!end.value || end.value < end.min) end.value = end.min;
  }
  renderCart();
});
end.addEventListener('change',renderCart);
find('cart-list').addEventListener('click', event => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  setChosen(button.dataset.remove,false);
  (find('cart-list').querySelector('button') || start).focus();
});
find('quote-form').addEventListener('submit', event => {
  event.preventDefault();
  if (renderCart()) find('quote-status').textContent = 'Расчёт готов. Это демонстрация, заявка не отправлена.';
});
renderCatalog();
renderCart();
