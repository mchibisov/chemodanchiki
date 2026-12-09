"""Run with Python, Playwright and Chromium installed."""
from pathlib import Path
import csv, os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
cases=[
('Отказ',[1],'Отказ от предложения','до бронирования'),
('Занято',[0,1],'Слот занят','Бронь не создана'),
('Поломка',[0,0,1],'Выдача остановлена','замену'),
('Успех',[0,0,0,0,0],'Расчёты закрыты','показ состоялся'),
('Показ сорван',[0,0,0,1,0],'Расчёты закрыты','осталась невыполненной'),
('Спор',[0,0,0,0,1],'Возврат требует проверки','открытым')]
rows=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
 p=b.new_page();p.set_default_timeout(3000)
 for width,height in [(390,844),(1440,900)]:
  p.set_viewport_size(dict(width=width,height=height))
  for v in 'AB':
   p.goto((root/f'mvp/variant_{v.lower()}.html').as_uri())
   p.wait_for_url('**/prototype.html?v='+v)
   p.wait_for_selector('#offer p' if v=='A' else '#offer dd')
   offer=p.locator('#offer').inner_text()
   assert all(x in offer for x in ['1 200 ₽','2 000 ₽','воскресенье до 18:00'])
   if v=='A': base=offer
   else:
    assert p.locator('#offer dd').count()==5
    assert ' '.join(base.replace(' — ',' ').split())==' '.join(offer.split())
   for i,(name,steps,end,msg) in enumerate(cases):
    buttons=p.locator('#content button')
    assert buttons.first.is_disabled()
    if steps[0]==0:p.locator('input[name=slot]').nth(i%2).check()
    for j in steps:
     assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
     buttons.nth(j).click()
     if p.locator('#stage').inner_text().startswith('Выдача в'):
      assert '3 200 ₽' in p.locator('#content').inner_text()
    actual=p.locator('#stage').inner_text()
    assert actual==end and msg in p.locator('#content').inner_text()
    p.get_by_text('Начать заново').click()
    assert p.locator('input:checked').count()==0 and buttons.first.is_disabled()
    rows.append([b.version,f'{width}x{height}',v,name,end,actual,'PASS'])
 b.close()
with (root/'data/browser_checks.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f,lineterminator='\n');w.writerow(['Chromium','Экран','Вариант','Сценарий','Ожидание','Результат','Статус']);w.writerows(rows)
print(len(rows),'PASS')
