# РЕГУЛЯР — сайт агентства

## Структура проекта

```
regulyar/
├── index.html              # Главная страница
├── css/
│   └── main.css            # Все стили сайта
├── js/
│   └── main.js             # Анимации, фильтры, навигация
├── images/
│   ├── team/               # 📸 Фото команды (5 человек)
│   ├── portfolio/          # 📸 Фото проектов (5 карточек)
│   ├── icons/              # 📸 Иконки блока «Почему мы» (3 шт)
│   └── hero/               # 📸 Изображения для hero-блока
├── fonts/                  # Локальные шрифты (если нужны)
└── README.md               # Этот файл
```

---

## Как вставить фото

Найдите в `index.html` комментарий `📸` рядом с нужным плейсхолдером и замените `<div>` на `<img>`:

### Команда (`images/team/`)
```html
<!-- БЫЛО: -->
<!-- 📸 ФОТО Дементьев Святослав: ... -->
<div class="team-photo"></div>

<!-- СТАЛО: -->
<img src="images/team/dementyev.jpg" alt="Дементьев Святослав" class="team-photo">
```
**Рекомендуемый размер:** 400×400px, квадрат, JPG или PNG

### Портфолио (`images/portfolio/`)
```html
<!-- БЫЛО: -->
<!-- 📸 ФОТО ПРОЕКТА: ... -->
<div class="portfolio-card-img"></div>

<!-- СТАЛО: -->
<img src="images/portfolio/project-1.jpg" alt="Название проекта" class="portfolio-card-img">
```
**Рекомендуемый размер:** 800×500px, JPG или WebP

### Иконки Why (`images/icons/`)
```html
<!-- БЫЛО: -->
<!-- 📸 ИКОНКА: ... -->
<div class="why-card-img"></div>

<!-- СТАЛО: -->
<img src="images/icons/icon-1.png" alt="" class="why-card-img">
```
**Рекомендуемый размер:** 64×64px, PNG с прозрачностью

---

## Ссылки-плейсхолдеры

Найдите в `index.html` комментарий `🔗` и замените `href="#"` на реальные ссылки кейсов:
```html
<!-- 🔗 ССЫЛКА НА КЕЙС: замените href="#" на ссылку проекта -->
<a href="/cases/branding-project" class="portfolio-card ...">
```

---

## Контактные данные

Найдите и замените в `index.html`:
- Телефон: `+7 917 817-11-22`
- Email: `svdementyev@gmail.com`
- Telegram: `@regularAG`
- VK: `https://vk.com/regularAG`

---

## Дизайн-система

| Параметр | Значение |
|---|---|
| Акцентный цвет | `#FF5825` |
| Фон страницы | `#f0efed` |
| Тёмный текст | `#050505` |
| Серый текст | `#737373` |
| Белые блоки | `#ffffff` |
| Шрифт заголовков | Helvetica Neue |
| Шрифт моно | IBM Plex Mono |
| Шрифт логотипа | Pixelify Sans |

---

## Выгрузка на хостинг

Загрузите **всю папку** `regulyar/` на хостинг. Все пути относительные — сайт работает из любой директории.

Рекомендуемые хостинги для статики:
- **Netlify** — перетащите папку на netlify.com/drop
- **Vercel** — `vercel deploy`
- **GitHub Pages** — push в репозиторий
- **Timeweb / Beget** — загрузите через FTP в `public_html/`
