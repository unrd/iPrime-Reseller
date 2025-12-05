# iPrime Resell — Premium Trade-in Landing Page

Премиальный лендинг для сервиса скупки и обмена техники Apple (Trade-in). Проект выполнен в темной эстетике с использованием **React 19**, **TailwindCSS** и анимаций **Framer Motion**.

## 🌟 Основные возможности

*   **Интерактивный калькулятор стоимости**: Пользователь выбирает модель, память и состояние, получая мгновенную предварительную оценку.
*   **Умная форма заявки**: Данные из калькулятора автоматически переносятся в модальное окно заявки.
*   **Адаптивность**: Полная поддержка мобильных устройств, планшетов и десктопов.
*   **Современный стек**: Использование ES Modules и CDN (не требует сборки Node.js для базового запуска).

## 🚀 Как запустить локально

Так как проект использует `importmap` и CDN версии библиотек, сборка (npm build) не является строго обязательной для просмотра, но рекомендуется использовать локальный сервер.

1.  **Скачайте проект**.
2.  Откройте папку в VS Code.
3.  Установите расширение **Live Server**.
4.  Нажмите `Go Live` (справа снизу) или кликните правой кнопкой мыши на `index.html` -> `Open with Live Server`.

## 🌍 Инструкция по развертыванию (Deployment)

Самый простой способ опубликовать этот сайт бесплатно — использовать **Vercel** или **Netlify**.

### Способ 1: Drag & Drop (Netlify) — Самый быстрый
1.  Зарегистрируйтесь на [app.netlify.com](https://app.netlify.com).
2.  Перейдите во вкладку "Sites".
3.  Просто перетащите папку с проектом в область "Drag and drop your site output folder here".
4.  Сайт будет доступен по выданной ссылке через несколько секунд.

### Способ 2: Vercel (Рекомендуемый для GitHub)
1.  Загрузите код в репозиторий GitHub.
2.  Зайдите на [vercel.com](https://vercel.com) -> "Add New Project".
3.  Импортируйте репозиторий.
4.  Framework Preset выберите: `Vite` или `Other`.
5.  Нажмите **Deploy**.

## ⚙️ Настройка отправки заявок (API)

В данный момент файл `components/Modal.tsx` имитирует отправку данных (`setTimeout`). Чтобы получать заявки в Telegram:

### 1. Получите ключи Telegram
1.  Напишите боту **@BotFather** в Telegram.
2.  Создайте нового бота командой `/newbot`.
3.  Скопируйте полученный **Token** (например: `123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11`).
4.  Создайте группу или чат, добавьте туда бота.
5.  Узнайте **Chat ID** (можно через бота @userinfobot или отправив сообщение и проверив `https://api.telegram.org/bot<TOKEN>/getUpdates`).

### 2. Измените код в `components/Modal.tsx`

Найдите функцию `handleSubmit` и замените её на:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // ВАШИ ДАННЫЕ (Лучше вынести в переменные окружения VITE_...)
    const BOT_TOKEN = 'ВАШ_ТОКЕН_ОТ_BOTFATHER';
    const CHAT_ID = 'ВАШ_ID_ЧАТА';

    const text = `
🔥 <b>Новая заявка!</b>
👤 <b>Имя:</b> ${formData.name}
📞 <b>Телефон:</b> ${formData.phone}
📱 <b>Устройство:</b> ${formData.device || 'Не указано'}
📝 <b>Комментарий:</b> ${formData.note || '-'}
    `;

    try {
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text,
                parse_mode: 'HTML'
            })
        });
        
        // Переход к экрану успеха
        setStep(2);
    } catch (error) {
        alert('Ошибка отправки. Попробуйте позже.');
        console.error(error);
    }
};
```

## 🛠 Структура цен (Редактирование)

Цены и модели хранятся в файле `components/TradeInSection.tsx`.
Чтобы изменить цены, найдите массив `models` или `storages`:

```typescript
const models = [
  { name: "iPhone 15 Pro Max", price: 105000 },
  // ... меняйте цены здесь
];
```

## 🎨 Стилизация

Все стили базируются на **TailwindCSS**. Конфигурация цветов (например, золотого) находится прямо в `index.html` в блоке `<script>tailwind.config = ...`.
