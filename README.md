# Mecenate Test App

Тестовое приложение ленты публикаций для платформы Mecenate.

## 🚀 Запуск

```bash
# Установка зависимостей
npm install

# Запуск в Expo Go
npx expo start

# Android
npx expo run:android

# iOS (только macOS)
npx expo run:ios
```

---

## 📱 Возможности

- Лента публикаций с пагинацией
- Pull-to-refresh
- Лайки (оптимистичные обновления)
- Платный контент (заглушка с кнопкой доната)
- Обработка ошибок с повторной загрузкой

---

## 🛠 Стек

- React Native + Expo SDK 52
- TypeScript
- MobX + React Query
- Axios
- Expo Router

---

## 📂 Структура

```text
src/
├── api/          # API клиент и эндпоинты
├── components/   # UI компоненты
├── features/     # Модули (feed)
├── hooks/        # Кастомные хуки
├── stores/       # MobX сторы
├── theme/        # Дизайн-токены
├── types/        # TypeScript типы
└── utils/        # Утилиты
```

---

## 🔑 Авторизация

API использует Bearer UUID. При первом запуске генерируется уникальный ID пользователя и сохраняется в AsyncStorage.

---

## 🌐 API

<https://k8s.mectest.ru/test-app>
