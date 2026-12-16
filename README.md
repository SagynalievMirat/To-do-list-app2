# ✅ Daily Todo's — To-Do List App with API Integration

Список задач с загрузкой, добавлением, изменением и удалением через API. Дизайн выполнен по макету Figma (тёмная тема, карточка в стиле телефона).

## Демо

https://sagynalievmirat.github.io/To-do-list-app2/

## Возможности

- Загрузка стартовых задач с сервера (GET)
- Добавление задачи кнопкой **Add Task** или клавишей Enter (POST)
- Отметка выполнения **Done / Undone** (PUT), выполненные задачи зачёркнуты
- Удаление задачи кнопкой **Remove** (DELETE)
- Список сохраняется в `localStorage` и остаётся после перезагрузки страницы
- Состояния «загрузка», «ошибка сети», «список пуст»
- Адаптивная вёрстка

## Технологии

HTML5, CSS3 (flexbox, шрифт Rubik), JavaScript ES6 (`fetch`, `async/await`). Без фреймворков и сборки.

## Установка и запуск

1. Клонируйте репозиторий:
   ```bash
   git clone https://github.com/SagynalievMirat/To-do-list-app2.git
   cd To-do-list-app2
   ```
2. Откройте `index.html` в браузере.

   Или запустите локальный сервер:
   ```bash
   python -m http.server 8000
   ```
   и перейдите на http://localhost:8000

Нужен интернет (запросы к API и шрифт Rubik).

## Структура проекта

```
├── index.html   # разметка
├── style.css    # стили по макету Figma
├── script.js    # логика и работа с API
├── favicon.svg, favicon-32.png, apple-touch-icon.png  # иконка сайта
└── README.md
```

## Работа с API

Используется [DummyJSON Todos](https://dummyjson.com/docs/todos), ключ не нужен.

| Действие | Запрос |
|---|---|
| Загрузить задачи | `GET https://dummyjson.com/todos?limit=6` |
| Добавить задачу | `POST https://dummyjson.com/todos/add` |
| Изменить статус | `PUT https://dummyjson.com/todos/{id}` |
| Удалить задачу | `DELETE https://dummyjson.com/todos/{id}` |

**Важно:** DummyJSON — тестовый сервис. Он отвечает на запросы как настоящий, но не сохраняет изменения. Поэтому актуальный список хранится в `localStorage`, а новые задачи (которых нет на сервере) не отправляют PUT и DELETE. При ошибке сервера статус задачи откатывается и показывается сообщение.

Чтобы заново загрузить задачи с сервера, очистите данные сайта в браузере (или выполните `localStorage.clear()` в консоли).
