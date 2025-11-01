# Настройка и работа с Android в Capacitor

## 📋 Предварительные требования

### 1. Установка Android Studio
- Скачайте и установите [Android Studio](https://developer.android.com/studio)
- При установке убедитесь, что выбраны:
  - Android SDK
  - Android SDK Platform
  - Android Virtual Device (для эмулятора)

### 2. Установка Java Development Kit (JDK)
- Требуется JDK 17 или новее
- Можно установить через Android Studio (File → Project Structure → SDK Location → JDK location)

### 3. Настройка переменных окружения
Добавьте в переменные окружения Windows:

```
ANDROID_HOME = C:\Users\[ВАШ_ПОЛЬЗОВАТЕЛЬ]\AppData\Local\Android\Sdk
```

Добавьте в PATH:
```
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\tools
%ANDROID_HOME%\tools\bin
```

## 🚀 Первый запуск

### 1. Откройте проект в Android Studio
```bash
npm run cap:open:android
```

### 2. Дождитесь синхронизации Gradle
При первом открытии Android Studio:
- Автоматически скачает необходимые зависимости
- Синхронизирует Gradle (может занять несколько минут)
- Если появятся ошибки, следуйте инструкциям в окне "Build" внизу экрана

### 3. Настройте устройство для запуска

#### Вариант А: Использование эмулятора
1. В Android Studio откройте Device Manager (три точки → Virtual Device Manager)
2. Нажмите "Create Device"
3. Выберите устройство (рекомендуется Pixel 5)
4. Выберите System Image (рекомендуется последняя версия Android)
5. Нажмите "Finish"

#### Вариант Б: Использование физического устройства
1. На Android устройстве включите режим разработчика:
   - Настройки → О телефоне → Нажмите 7 раз на "Номер сборки"
2. Включите отладку по USB:
   - Настройки → Для разработчиков → Отладка по USB
3. Подключите устройство к компьютеру через USB
4. Разрешите отладку во всплывающем окне на устройстве

### 4. Запустите приложение
- Нажмите зеленую кнопку "Run" (▶️) в Android Studio
- Или используйте команду: `npm run cap:run:android`

## 🔄 Рабочий процесс разработки

### После изменений в коде React/TypeScript

1. **Полная синхронизация** (после изменений в коде):
```bash
npm run cap:sync
```

2. **Только копирование веб-файлов** (если не меняли нативный код):
```bash
npm run cap:copy
```

3. **Запуск в Android Studio**:
```bash
npm run cap:open:android
```

### Live Reload (горячая перезагрузка)

Для разработки с live reload:

1. Запустите dev сервер Vite:
```bash
npm run dev
```

2. Обновите `capacitor.config.ts`:
```typescript
const config: CapacitorConfig = {
  // ... существующая конфигурация
  server: {
    url: 'http://192.168.1.X:5173', // замените на IP вашего компьютера
    cleartext: true
  }
};
```

3. Синхронизируйте и запустите:
```bash
npx cap sync android
npm run cap:run:android
```

⚠️ **Важно**: Перед релизом уберите `server.url` из конфигурации!

## 🔧 Настройка приложения

### Изменение названия приложения
В `capacitor.config.ts`:
```typescript
appName: 'Ваше название'
```

### Изменение App ID (bundle ID)
В `capacitor.config.ts`:
```typescript
appId: 'com.yourcompany.yourapp'
```

После изменения App ID:
```bash
npx cap sync android
```

### Изменение иконки приложения
1. Создайте иконку размером 1024x1024px
2. Используйте [Android Asset Studio](https://romannurik.github.io/AndroidAssetStudio/icons-launcher.html)
3. Скачайте и замените файлы в `android/app/src/main/res/mipmap-*`

### Изменение splash screen
Замените файлы `splash.png` в:
```
android/app/src/main/res/drawable-*/
```

## 📦 Сборка для релиза

### 1. Подготовка к релизу
Обновите версию в `package.json`:
```json
"version": "1.0.0"
```

### 2. Соберите проект
```bash
npm run build
npx cap sync android
```

### 3. В Android Studio:
1. Build → Generate Signed Bundle / APK
2. Выберите "APK" или "Android App Bundle"
3. Создайте или выберите keystore
4. Выберите build variant "release"
5. Нажмите "Finish"

### 4. Найдите собранный файл
- APK: `android/app/build/outputs/apk/release/app-release.apk`
- AAB: `android/app/build/outputs/bundle/release/app-release.aab`

## 🐛 Решение проблем

### Ошибка: "SDK location not found"
Создайте файл `android/local.properties`:
```
sdk.dir=C\:\\Users\\[ВАШ_ПОЛЬЗОВАТЕЛЬ]\\AppData\\Local\\Android\\Sdk
```

### Ошибка: "Gradle sync failed"
1. В Android Studio: File → Invalidate Caches → Invalidate and Restart
2. Удалите папку `android/.gradle`
3. Откройте проект снова

### Приложение не обновляется
```bash
# Полная пересборка
npm run build
npx cap sync android --force
```

### Ошибки с плагинами Capacitor
```bash
# Переустановка плагинов
npm install @capacitor/core @capacitor/android @capacitor/app @capacitor/splash-screen @capacitor/status-bar
npx cap sync android
```

## 📱 Полезные плагины Capacitor

Уже установлены:
- **@capacitor/app** - жизненный цикл приложения
- **@capacitor/splash-screen** - экран загрузки
- **@capacitor/status-bar** - управление статус-баром

Другие популярные плагины:
```bash
# Камера
npm install @capacitor/camera

# Файловая система
npm install @capacitor/filesystem

# Уведомления
npm install @capacitor/local-notifications

# Геолокация
npm install @capacitor/geolocation

# После установки:
npx cap sync android
```

## 📚 Дополнительные ресурсы

- [Документация Capacitor](https://capacitorjs.com/docs)
- [Плагины Capacitor](https://capacitorjs.com/docs/plugins)
- [Android Developer Guide](https://developer.android.com/guide)
- [Capacitor Community Plugins](https://github.com/capacitor-community)

## ⚡ Быстрая справка команд

```bash
# Сборка и синхронизация
npm run cap:sync

# Открыть в Android Studio
npm run cap:open:android

# Запустить на устройстве
npm run cap:run:android

# Только копирование файлов
npm run cap:copy

# Добавить новую платформу
npx cap add android

# Обновить плагины
npx cap sync

# Просмотр логов
npx cap run android -l
```

---

💡 **Совет**: Держите Android Studio открытым во время разработки для быстрого доступа к логам и отладке.



