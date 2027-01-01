# Книга контактів · 39

[Відкрити на GitHub Pages](https://tarasvm21.github.io/HW-39-react/)

Реєстрація, вхід, відновлення профілю, приватні контакти, фільтр і вихід. Сторінки `#/register`, `#/login` і `#/contacts` відкриваються напряму на GitHub Pages. Авторизація працює через [GoIT Contacts API](https://connections-api.goit.global/docs/). Пароль не записується в Redux або у сховище. Токен потрібен лише в поточній вкладці. Використовуй вигадані контакти та окремий тестовий пароль.

## Локальний запуск

Підійде Node.js 22. Виконай `npm ci`, потім `npm start`.

## Перевірка та публікація

- `npm test -- --watchAll=false --runInBand` запускає тести.
- `npm run lint:js` перевіряє код.
- `npm run pages` оновлює статичну збірку в `docs`. Для публікації закоміть зміни в main.

Проєкт продовжує попередні вправи на основі [React Homework Template](https://github.com/goitacademy/react-homework-template).
