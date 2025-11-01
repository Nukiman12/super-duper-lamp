# Online Library - React + TypeScript + Vite + Capacitor

Проект онлайн библиотеки, построенный на React, TypeScript, Vite и Cloudflare Workers с поддержкой Capacitor для Android.

## Доступные скрипты

### Веб-разработка
- `npm run dev` - запуск dev сервера
- `npm run build` - сборка проекта
- `npm run preview` - предпросмотр собранного проекта
- `npm run deploy` - деплой на Cloudflare Workers

### Capacitor / Android
- `npm run cap:sync` - синхронизация веб-ресурсов с Android
- `npm run cap:open:android` - открыть проект в Android Studio
- `npm run cap:run:android` - собрать и запустить на Android устройстве
- `npm run cap:copy` - скопировать веб-ресурсы в Android

## Работа с Android

### Требования
- [Android Studio](https://developer.android.com/studio)
- Java Development Kit (JDK) 17 или новее
- Android SDK (можно установить через Android Studio)

### Первый запуск
1. Установите Android Studio
2. Запустите `npm run cap:open:android` для открытия проекта в Android Studio
3. Дождитесь синхронизации Gradle
4. Подключите Android устройство или запустите эмулятор
5. Нажмите "Run" в Android Studio

### Обновление приложения
После изменений в веб-коде:
```bash
npm run cap:sync
```

Это соберет проект и синхронизирует изменения с Android.

## Технологии

- **React 19** - UI библиотека
- **TypeScript** - типизированный JavaScript
- **Vite** - современный сборщик
- **Cloudflare Workers** - serverless платформа
- **Capacitor** - нативная обертка для мобильных приложений

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
